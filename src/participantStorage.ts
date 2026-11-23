import { isParticipant, type Participant } from './participant';

const STORAGE_KEY = 'participants';

export function clearParticipants(): void {
    localStorage.removeItem(STORAGE_KEY);
}

export function loadParticipants(): Participant[] {
    let data: unknown;

    try {
        data = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    } catch (error) {
        console.warn(
            'Gespeicherte Teilnehmer konnten nicht gelesen werden:',
            error,
        );
        return [];
    }

    if (!Array.isArray(data)) {
        return [];
    }

    return data.filter(isParticipant);
}

export function saveParticipants(list: Participant[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}
