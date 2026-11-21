import 'bootstrap';
import './styles.scss';

const formEl = document.getElementById('form-add') as HTMLFormElement;

const radioElIsMemberYes = document.getElementById(
    'isMemberYes',
) as HTMLInputElement;
const radioElIsMemberNo = document.getElementById(
    'isMemberNo',
) as HTMLInputElement;

const radioElVoteRightYes = document.getElementById(
    'voteRightYes',
) as HTMLInputElement;
const radioElVoteRightNo = document.getElementById(
    'voteRightNo',
) as HTMLInputElement;

function handleVoteRadiosByMember(isMember: boolean): void {
    radioElVoteRightYes.checked = false;
    radioElVoteRightNo.checked = false;

    if (!isMember) {
        radioElVoteRightYes.disabled = true;
        radioElVoteRightYes.required = false;

        radioElVoteRightNo.disabled = true;
        radioElVoteRightNo.required = false;

        return;
    }

    radioElVoteRightYes.disabled = false;
    radioElVoteRightYes.required = true;
    radioElVoteRightNo.disabled = false;
}

formEl.addEventListener('change', (event) => {
    const target = event.target as HTMLInputElement;

    if (target.name !== 'isMember') {
        return;
    }

    handleVoteRadiosByMember(target.value === 'ja');
});

formEl.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(formEl);

    console.log(Object.fromEntries(formData));

    console.table([...formData.entries()]);
    console.log(formData.entries());
});
