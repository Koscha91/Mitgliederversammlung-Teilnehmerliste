import 'bootstrap';
import './styles.scss';

// define form elements
const formEl = document.getElementById('form-add') as HTMLFormElement;

// const firstNameEl = document.getElementById('firstName') as HTMLInputElement;
// const lastNameEl = document.getElementById('lastName') as HTMLInputElement;
// const radioElIsMemberYes = document.getElementById('isMemberYes') as HTMLInputElement;
// const radioElIsMemberNo = document.getElementById('isMemberNo') as HTMLInputElement;

const radioElVoteRightYes = document.getElementById('voteRightYes') as HTMLInputElement;
const radioElVoteRightNo = document.getElementById('voteRightNo') as HTMLInputElement;

const participantTBodyEl = document.querySelector('#participant-list tbody') as HTMLTableSectionElement;

const singleParticipantTemplate = document.getElementById('single-participant') as HTMLTemplateElement;

const clearBtnEl = document.getElementById('btn-clear') as HTMLButtonElement;
const openClearModalBtnEl = document.getElementById('btn-open-clear-modal') as HTMLButtonElement;

// for testing
// firstNameEl.value = 'Fritz';
// lastNameEl.value = 'Huber';
// radioElIsMemberYes.checked = true;
// radioElVoteRightYes.checked = true;

type Participant = {
    firstName: string;
    lastName: string;
    isMember: boolean;
    voteRight: boolean;
};

const participants: Participant[] = JSON.parse(localStorage.getItem('participants') ?? '[]');

/** enable or disable vote radios by is participant radio change
 *
 * @param isMember
 * @returns null
 */
function handleVoteRadiosByMember(isMember: boolean): void {
    if (!isMember) {
        radioElVoteRightYes.disabled = true;
        radioElVoteRightYes.required = false;
        radioElVoteRightNo.required = false;
        radioElVoteRightNo.checked = true;
        radioElVoteRightYes.checked = false;

        return;
    }

    radioElVoteRightYes.disabled = false;
    radioElVoteRightYes.required = true;
    radioElVoteRightNo.disabled = false;

    radioElVoteRightYes.checked = false;
    radioElVoteRightNo.checked = false;

    return;
}

function addParticipant(formData: FormData) {
    const newParticipant: Participant = {
        firstName: String(formData.get('firstName')).trim(),
        lastName: String(formData.get('lastName')).trim(),
        isMember: formData.get('isMember') === 'true',
        voteRight: formData.get('voteRight') === 'true',
    };

    if (
        participants.some((participant) => {
            return (
                participant.firstName.toLocaleLowerCase() === newParticipant.firstName.toLocaleLowerCase() &&
                participant.lastName.toLocaleLowerCase() === newParticipant.lastName.toLocaleLowerCase()
            );
        })
    ) {
        alert('Teilnehmer wurde bereits angelegt! Erneutes Anlegen nicht möglich.');
        return;
    }

    participants.push(newParticipant);

    renderParticipants();
}

function sortParticipants(): void {
    participants.sort(
        (a, b) =>
            a.lastName.localeCompare(b.lastName, 'de') ||
            a.firstName.localeCompare(b.firstName, 'de'),
    );

    return;
}

function renderParticipants(): void {
    sortParticipants();

    // remove all participant from table
    participantTBodyEl.replaceChildren();

    // add participants to table in right order
    participants.forEach((participant) => {
        const newParticipantRowEl = singleParticipantTemplate.content.cloneNode(true) as DocumentFragment;

        newParticipantRowEl.querySelector('.firstName')!.textContent = participant.firstName;
        newParticipantRowEl.querySelector('.lastName')!.textContent = participant.lastName;
        newParticipantRowEl.querySelector('.isMember')!.textContent = participant.isMember ? 'Ja' : 'Nein';
        newParticipantRowEl.querySelector('.voteRight')!.textContent = participant.voteRight ? 'Ja' : 'Nein';

        participantTBodyEl.append(newParticipantRowEl);
    });

    // write participants to local storage
    localStorage.setItem('participants', JSON.stringify(participants));

    if(participants.length){
        openClearModalBtnEl.disabled = false;
    }
    else{
        openClearModalBtnEl.disabled = true;
    }
}

function clearParticipantsTable() {
    participants.length = 0; // because of const for participants
    localStorage.removeItem('participants');
    renderParticipants();
}

formEl.addEventListener('change', (event) => {
    const target = event.target as HTMLInputElement;

    if (target.name !== 'isMember') {
        return;
    }

    handleVoteRadiosByMember(target.value === 'true');
});

formEl.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(formEl);

    console.table([...formData.entries()]);

    addParticipant(formData);

    formEl.reset();
    handleVoteRadiosByMember(true);
});

clearBtnEl.addEventListener('click', clearParticipantsTable);

// render participants from local storage if exists
renderParticipants();
