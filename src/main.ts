import 'bootstrap';
import './styles.scss';
import {
    getParticipantStats,
    isDuplicate,
    participantFromFormData,
    sortParticipants,
    type Participant,
} from './participant';
import { clearParticipants, loadParticipants, saveParticipants } from './participantStorage';

// define form elements
const formEl = document.getElementById('form-add') as HTMLFormElement;

// const firstNameEl = document.getElementById('firstName') as HTMLInputElement;
// const lastNameEl = document.getElementById('lastName') as HTMLInputElement;
// const radioElIsMemberYes = document.getElementById('isMemberYes') as HTMLInputElement;
// const radioElIsMemberNo = document.getElementById('isMemberNo') as HTMLInputElement;

const radioElVoteRightYes = document.getElementById(
    'voteRightYes',
) as HTMLInputElement;
const radioElVoteRightNo = document.getElementById(
    'voteRightNo',
) as HTMLInputElement;

const participantTBodyEl = document.querySelector(
    '#participant-list tbody',
) as HTMLTableSectionElement;

const singleParticipantTemplate = document.getElementById(
    'single-participant',
) as HTMLTemplateElement;

const clearBtnEl = document.getElementById('btn-clear') as HTMLButtonElement;
const openClearModalBtnEl = document.getElementById(
    'btn-open-clear-modal',
) as HTMLButtonElement;

// stats elements
const statsTotalEl = document.getElementById("statsTotal") as HTMLSpanElement;
const statsMemberEl = document.getElementById("statsMembers") as HTMLSpanElement;
const statsVotersEl = document.getElementById("statsVoters") as HTMLSpanElement;

// for testing
// firstNameEl.value = 'Fritz';
// lastNameEl.value = 'Huber';
// radioElIsMemberYes.checked = true;
// radioElVoteRightYes.checked = true;

const participants: Participant[] = loadParticipants();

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
    const newParticipant: Participant = participantFromFormData(formData);

    if (isDuplicate(participants, newParticipant)) {
        alert(
            'Teilnehmer wurde bereits angelegt! Erneutes Anlegen nicht möglich.',
        );
        return;
    }

    participants.push(newParticipant);

    // write participants to local storage
    saveParticipants(participants);

    renderParticipants();
}

function renderParticipants(): void {
    const sortedParticipants = sortParticipants(participants);

    // remove all participant from table
    participantTBodyEl.replaceChildren();

    // add participants to table in right order
    sortedParticipants.forEach((participant) => {
        const newParticipantRowEl = singleParticipantTemplate.content.cloneNode(
            true,
        ) as DocumentFragment;

        newParticipantRowEl.querySelector('.firstName')!.textContent =
            participant.firstName;
        newParticipantRowEl.querySelector('.lastName')!.textContent =
            participant.lastName;
        newParticipantRowEl.querySelector('.isMember')!.textContent =
            participant.isMember ? 'Ja' : 'Nein';
        newParticipantRowEl.querySelector('.voteRight')!.textContent =
            participant.voteRight ? 'Ja' : 'Nein';

        participantTBodyEl.append(newParticipantRowEl);
    });

    if (participants.length) {
        openClearModalBtnEl.disabled = false;
    } else {
        openClearModalBtnEl.disabled = true;
    }

    // render participant stats
    const participantStats = getParticipantStats(participants);

    statsTotalEl.textContent = String(participantStats.total);
    statsMemberEl.textContent = String(participantStats.members);
    statsVotersEl.textContent = String(participantStats.voters);    
}

function clearParticipantsTable() {
    participants.length = 0; // because of const for participants
    clearParticipants();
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
