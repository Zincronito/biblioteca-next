import { prisma } from '@/app/lib/prisma';
import { crearLibro } from '@/app/lib/actions';

export default async function NuevoLibroPage() {
  const categorias = await prisma.categoria.findMany();

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow">
      <h1 className="text-2xl font-bold mb-6 text-black">Nuevo Libro</h1>
      <form action={crearLibro} className="space-y-4">
        <input name="titulo" placeholder="Título" required className="w-full p-2 border rounded text-black" />
        <input name="autor" placeholder="Autor" required className="w-full p-2 border rounded text-black" />
        <input name="anio" type="number" placeholder="Año" required className="w-full p-2 border rounded text-black" />
        <input name="editorial" placeholder="Editorial" required className="w-full p-2 border rounded text-black" />
        
        <select name="categoriaId" required className="w-full p-2 border rounded text-black">
          <option value="">Selecciona Categoría</option>
          {categorias.map(cat => (
            <option key={cat.id} value={cat.id}>{cat.nombre}</option>
          ))}
        </select>
        
        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
          Guardar Libro
        </button>
      </form>
    </div>
  );
}