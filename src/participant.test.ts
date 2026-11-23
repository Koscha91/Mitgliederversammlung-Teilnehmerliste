import { describe, expect, test } from 'vitest';
import {
    getParticipantStats,
    isDuplicate,
    isParticipant,
    participantFromFormData,
    sortParticipants,
    type Participant,
} from './participant';

describe('participantFromFormData', () => {
    test('liest alle Werte und wandelt "true"/"false" in Booleans um', () => {
        // Arrange: Formulardaten vorbereiten
        const formData = new FormData();
        formData.set('firstName', 'Anna');
        formData.set('lastName', 'Schmidt');
        formData.set('isMember', 'true');
        formData.set('voteRight', 'false');

        // Act: Funktion aufrufen
        const result = participantFromFormData(formData);

        // Assert: Ergebnis prüfen
        expect(result).toEqual({
            firstName: 'Anna',
            lastName: 'Schmidt',
            isMember: true,
            voteRight: false,
        });
    });

    test('entfernt Leerzeichen am Anfang und Ende', () => {
        const formData = new FormData();
        formData.set('firstName', '  Anna ');
        formData.set('lastName', ' Schmidt  ');

        const result = participantFromFormData(formData);

        expect(result.firstName).toBe('Anna');
        expect(result.lastName).toBe('Schmidt');
    });

    test('fehlendes voteRight (gesperrtes Radio) ergibt false', () => {
        const formData = new FormData();
        formData.set('isMember', 'false');
        // voteRight wird absichtlich nicht gesetzt

        expect(participantFromFormData(formData).voteRight).toBe(false);
    });
});

describe('isDuplicate', () => {
    const participantList: Participant[] = [
        {
            firstName: 'Konrad',
            lastName: 'Schauer',
            isMember: true,
            voteRight: true,
        },
    ];

    test('Teilnehmers, welcher exakt so in Liste bereits vorhanden ist.', () => {
        expect(
            isDuplicate(participantList, {
                firstName: 'Konrad',
                lastName: 'Schauer',
                isMember: true,
                voteRight: true,
            }),
        ).toBe(true);
    });

    test('Klein geschriebener Teilnehmer.', () => {
        expect(
            isDuplicate(participantList, {
                firstName: 'konrad',
                lastName: 'schauer',
                isMember: true,
                voteRight: true,
            }),
        ).toBe(true);
    });

    test('Teilnehmer mit gleichen Vor- und Nachnamen, jedoch mit unterschiedlichen boolean Werten.', () => {
        expect(
            isDuplicate(participantList, {
                firstName: 'Konrad',
                lastName: 'Schauer',
                isMember: false,
                voteRight: true,
            }),
        ).toBe(true);
        expect(
            isDuplicate(participantList, {
                firstName: 'Konrad',
                lastName: 'Schauer',
                isMember: true,
                voteRight: false,
            }),
        ).toBe(true);
    });

    test('Bestehender Teilnehmer ungetrimmt.', () => {
        expect(
            isDuplicate(participantList, {
                firstName: '  Konrad ',
                lastName: 'Schauer',
                isMember: true,
                voteRight: true,
            }),
        ).toBe(true);
        expect(
            isDuplicate(participantList, {
                firstName: 'Konrad',
                lastName: ' Schauer',
                isMember: true,
                voteRight: true,
            }),
        ).toBe(true);
    });

    test('Andere Personen.', () => {
        expect(
            isDuplicate(participantList, {
                firstName: 'Anna',
                lastName: 'Stephan',
                isMember: true,
                voteRight: true,
            }),
        ).toBe(false);
        expect(
            isDuplicate(participantList, {
                firstName: 'Anna',
                lastName: 'Schauer',
                isMember: true,
                voteRight: true,
            }),
        ).toBe(false);
        expect(
            isDuplicate(participantList, {
                firstName: 'Konrad',
                lastName: 'Stephan',
                isMember: true,
                voteRight: true,
            }),
        ).toBe(false);
    });
});

describe('isParticipant', () => {
    test('Kein Teilnehmer-Objekt übergeben.', () => {
        expect(isParticipant('test')).toBe(false);
        expect(isParticipant(null)).toBe(false);
        expect(isParticipant({ irgendeinobject: 'value' })).toBe(false);
    });

    test('Gültiger Teilnehmer.', () => {
        expect(
            isParticipant({
                firstName: 'Anna',
                lastName: 'Schmidt',
                isMember: true,
                voteRight: false,
            }),
        ).toBe(true);
    });

    test('Ungültiger Teilnehmer.', () => {
        expect(
            isParticipant({
                firstName: 'Anna',
                lastName: 'Schmidt',
                isMember: true,
                voteRight: "ja",
            }),
        ).toBe(false);
    });
});

describe('getParticipantStats', () => {
    function makeParticipant(
        isMember: boolean,
        voteRight: boolean,
    ): Participant {
        return { firstName: 'Anna', lastName: 'Schmidt', isMember, voteRight };
    }

    const mixedList: Participant[] = [
        makeParticipant(true, true), // Mitglied, wahlberechtigt
        makeParticipant(true, true), // Mitglied, wahlberechtigt
        makeParticipant(true, false), // Mitglied, nicht wahlberechtigt
        makeParticipant(false, false), // Gast
    ];

    test('leere Liste ergibt überall 0', () => {
        expect(getParticipantStats([])).toEqual({
            total: 0,
            members: 0,
            voters: 0,
        });
    });

    test('zählt Teilnehmer, Mitglieder und Wahlberechtigte', () => {
        expect(getParticipantStats(mixedList)).toEqual({
            total: 4,
            members: 3,
            voters: 2,
        });
    });

    test('Nichtmitglied mit voteRight zählt nicht als wahlberechtigt', () => {
        const list = [makeParticipant(false, true)];

        expect(getParticipantStats(list).voters).toBe(0);
    });

    test('voters <= members <= total', () => {
        const stats = getParticipantStats([
            ...mixedList,
            makeParticipant(false, true),
        ]);

        expect(stats.voters).toBeLessThanOrEqual(stats.members);
        expect(stats.members).toBeLessThanOrEqual(stats.total);
    });
});

describe('sortParticipants', () => {
    /** Erzeugt einen Teilnehmer – nur die Namen sind für die Sortierung wichtig. */
    function makeParticipant(firstName: string, lastName: string): Participant {
        return { firstName, lastName, isMember: true, voteRight: true };
    }

    /** Hilfsfunktion: macht aus der Liste lesbare Namen für den Vergleich. */
    function names(list: Participant[]): string[] {
        return list.map((p) => `${p.lastName}, ${p.firstName}`);
    }

    test('sortiert nach Nachname', () => {
        const list = [
            makeParticipant('Anna', 'Zander'),
            makeParticipant('Ben', 'Adler'),
        ];

        expect(names(sortParticipants(list))).toEqual([
            'Adler, Ben',
            'Zander, Anna',
        ]);
    });

    test('bei gleichem Nachnamen nach Vorname', () => {
        const list = [
            makeParticipant('Zoe', 'Huber'),
            makeParticipant('Anna', 'Huber'),
        ];

        expect(names(sortParticipants(list))).toEqual([
            'Huber, Anna',
            'Huber, Zoe',
        ]);
    });

    test('Nachname hat Vorrang vor Vorname', () => {
        const list = [
            makeParticipant('Anna', 'Zander'),
            makeParticipant('Zoe', 'Adler'),
        ];

        expect(names(sortParticipants(list))).toEqual([
            'Adler, Zoe',
            'Zander, Anna',
        ]);
    });

    test('sortiert Umlaute richtig ein', () => {
        const list = [
            makeParticipant('Anna', 'Bauer'),
            makeParticipant('Anna', 'Ärger'),
        ];

        expect(names(sortParticipants(list))).toEqual([
            'Ärger, Anna',
            'Bauer, Anna',
        ]);
    });

    test('verändert das Original-Array nicht', () => {
        const list = [
            makeParticipant('Anna', 'Zander'),
            makeParticipant('Ben', 'Adler'),
        ];

        sortParticipants(list);

        expect(names(list)).toEqual(['Zander, Anna', 'Adler, Ben']);
    });

    test('gibt ein neues Array zurück', () => {
        const list = [makeParticipant('Anna', 'Huber')];

        expect(sortParticipants(list)).not.toBe(list);
    });

    test('leere Liste ergibt leere Liste', () => {
        expect(sortParticipants([])).toEqual([]);
    });
});
