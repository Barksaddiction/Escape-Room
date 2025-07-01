import { Item } from '../models/Item';

export const key = new Item('Key', 'A rusty old key', 'tool');
export const note = new Item('Note', 'A crumpled piece of paper with strange symbols', 'clue');

export const items = [note, key];

