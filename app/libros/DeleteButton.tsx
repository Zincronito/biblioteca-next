'use client';

import { eliminarLibro } from '@/app/lib/actions';

export default function DeleteButton({ id }: { id: number }) {
  return (
    <form action={eliminarLibro}>
      <input type="hidden" name="id" value={id} />
      <button 
        type="submit" 
        className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition-colors font-medium"
        onClick={(e) => {
          if (!confirm('¿Estás seguro de que deseas eliminar este libro?')) {
            e.preventDefault();
          }
        }}
      >
        Eliminar
      </button>
    </form>
  );
}