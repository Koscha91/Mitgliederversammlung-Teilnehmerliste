import type { Participant } from './participant';

const STORAGE_KEY = 'participants';

export function clearParticipants(){
    localStorage.removeItem(STORAGE_KEY);
}

export function loadParticipants(): Participant[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
}

export function saveParticipants(list: Participant[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

