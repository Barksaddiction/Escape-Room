import fs from 'fs';
import path from 'path';
import { Player } from '../models/Player';
import { GameLogger } from './GameLogger';

const logger = GameLogger.getInstance();

type SaveData = {
    player: {
        name: string;
        currentRoom: string;
        visitedRooms: string[];
        inventory: string[];
        solvedPuzzles: string[];
    };
    timestamp: number;
};

export class SaveManager {
    private static SAVE_DIR = path.join(__dirname, 'saves');

    constructor() {
        this.ensureSaveDirExists();
    }

    private ensureSaveDirExists(): void {
        if (!fs.existsSync(SaveManager.SAVE_DIR)) {
            fs.mkdirSync(SaveManager.SAVE_DIR, { recursive: true });
        }
    }

    public saveGame(player: Player, slot: number = 1): boolean {
        try {
            const saveData: SaveData = {
                player: {
                    name: player.name,
                    currentRoom: player.currentRoom.name,
                    visitedRooms: player.visitedRooms.map(room => room.name),
                    inventory: player.inventory.listItems(),
                    solvedPuzzles: player.getSolvedPuzzles()
                },
                timestamp: Date.now()
            };

            const savePath = path.join(SaveManager.SAVE_DIR, `save_${slot}.json`);
            fs.writeFileSync(savePath, JSON.stringify(saveData, null, 2));
            logger.success(`Game saved successfully in slot ${slot}`);
            return true;
        } catch (error) {
            logger.error(`Failed to save game: ${error instanceof Error ? error.message : String(error)}`);
            return false;
        }
    }

    public loadGame(slot: number = 1): SaveData | null {
        try {
            const savePath = path.join(SaveManager.SAVE_DIR, `save_${slot}.json`);
            if (!fs.existsSync(savePath)) {
                logger.error(`No save file found in slot ${slot}`);
                return null;
            }

            const data = fs.readFileSync(savePath, 'utf-8');
            return JSON.parse(data) as SaveData;
        } catch (error) {
            logger.error(`Failed to load game: ${error instanceof Error ? error.message : String(error)}`);
            return null;
        }
    }

    public listSaves(): { slot: number; timestamp: number }[] {
        try {
            return fs.readdirSync(SaveManager.SAVE_DIR)
                .filter(file => file.startsWith('save_') && file.endsWith('.json'))
                .map(file => {
                    const slot = parseInt(file.replace('save_', '').replace('.json', ''));
                    const data = fs.readFileSync(path.join(SaveManager.SAVE_DIR, file), 'utf-8');
                    const { timestamp } = JSON.parse(data) as SaveData;
                    return { slot, timestamp };
                })
                .sort((a, b) => b.timestamp - a.timestamp);
        } catch (error) {
            logger.error(`Error listing saves: ${error instanceof Error ? error.message : String(error)}`);
            return [];
        }
    }
}