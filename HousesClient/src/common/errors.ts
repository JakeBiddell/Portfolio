export const errors = {
    somehingWentWrong: 'Something went wrong, please try again.',
    noPassword: 'You must enter a password.',
    noUserName: 'You must enter a username.',
    passwordCriteria: 'Password must be at least 8 characters long and ' +
        'contain 1 number, 1 uppercase, 1 lowercase, and 1 special character.',
    passwordToShort: 'Password must be at least 8 characters long.',
    UserNameTaken: username => `The username ${username} has already been taken, please try again.`,
    passwordDoesNotMatch: 'Confirmation password does not match password.',
    userNameToShort: 'Username must be at least 8 Characters long',
    loginFailed: 'Log in failed, please try again.',
    alreadyLoggedIn: ' You are already logged in.'
};
