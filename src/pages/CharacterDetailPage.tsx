import { useParams } from 'react-router';

export function CharacterDetailPage() {
  const { id } = useParams();
  return (
    <div>
      <h2>Character Detail</h2>
      <p>ID: {id}</p>
    </div>
  );
}
