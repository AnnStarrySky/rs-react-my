import { Outlet } from 'react-router';

export function CharacterListPage() {
  return (
    <div>
      <h1>Character List</h1>
      <p>List will be here</p>
      <Outlet />
    </div>
  );
}
