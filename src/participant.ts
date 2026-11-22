export type Participant = {
    firstName: string;
    lastName: string;
    isMember: boolean;
    voteRight: boolean;
};

export type ParticipantStats = {
    total: number;
    members: number;
    voters: number;
};

export function isDuplicate(
    list: Participant[],
    entry2Test: Participant,
): boolean {
    return list.some((participant) => {
        return (
            normalizeName(participant.firstName) ===
                normalizeName(entry2Test.firstName) &&
            normalizeName(participant.lastName) ===
                normalizeName(entry2Test.lastName)
        );
    });
}

export function getParticipantStats(list: Participant[]): ParticipantStats {
    return {
        total: list.length,
        members: list.filter((p) => p.isMember).length,
        voters: list.filter((p) => p.isMember && p.voteRight).length,
    };
}

export function sortParticipants(list: Participant[]): Participant[] {
    return [...list].sort(
        (a, b) =>
            a.lastName.localeCompare(b.lastName, 'de') ||
            a.firstName.localeCompare(b.firstName, 'de'),
    );
}

export function participantFromFormData(formData: FormData): Participant {
    return {
        firstName: String(formData.get('firstName')).trim(),
        lastName: String(formData.get('lastName')).trim(),
        isMember: formData.get('isMember') === 'true',
        voteRight: formData.get('voteRight') === 'true',
    };
}

function normalizeName(name: string): string {
    return name.toLowerCase().trim();
}
