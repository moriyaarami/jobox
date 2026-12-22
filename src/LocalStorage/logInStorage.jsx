export function SetLogInStorage(status) {
  localStorage.setItem('userLogIn', status);
}

export function GetLogInStatus() {
  return localStorage.getItem('userLogIn');
}
