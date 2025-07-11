import { rooms } from './RoomData';
import { Room } from '../models/Room';

export class RoomRegistry {
    private static instance: RoomRegistry;
    private roomMap: Map<string, Room>;

    private constructor() {
        this.roomMap = new Map();
        Object.values(rooms).forEach(room => {
            this.roomMap.set(room.name.toLowerCase(), room);
        });
    }

    public static getInstance(): RoomRegistry {
        if (!RoomRegistry.instance) {
            RoomRegistry.instance = new RoomRegistry();
        }
        return RoomRegistry.instance;
    }

    public getRoomByName(name: string): Room | undefined {
        return this.roomMap.get(name.toLowerCase());
    }
}