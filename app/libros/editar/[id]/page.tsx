import { prisma } from '@/app/lib/prisma';
import { editarLibro } from '@/app/lib/actions';

// 1. Definimos params como una Promesa en el tipo
export default async function EditarLibroPage({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  
  // 2. IMPORTANTE: Esperamos a que la promesa se resuelva para obtener los datos
  const resolvedParams = await params;
  const id = parseInt(resolvedParams.id);
  
  // 3. Ahora que tenemos el ID real, buscamos el libro y las categorías
  const libro = await prisma.libro.findUnique({ 
    where: { id } 
  });
  
  const categorias = await prisma.categoria.findMany();

  if (!libro) {
    return (
      <div className="p-8 text-center text-red-500">
        Error: El libro con ID {id} no existe.
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow mt-10">
      <h1 className="text-2xl font-bold mb-6 text-black">Editar Libro</h1>
      
      <form action={editarLibro} className="space-y-4">
        {/* Campo oculto para enviar el ID a la acción */}
        <input type="hidden" name="id" value={libro.id} />
        
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Título</label>
          <input name="titulo" defaultValue={libro.titulo} required className="w-full p-2 border rounded text-black" />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Autor</label>
          <input name="autor" defaultValue={libro.autor} required className="w-full p-2 border rounded text-black" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Año</label>
            <input name="anio" type="number" defaultValue={libro.anio} required className="w-full p-2 border rounded text-black" />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Editorial</label>
            <input name="editorial" defaultValue={libro.editorial} required className="w-full p-2 border rounded text-black" />
          </div>
        </div>
        
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Categoría</label>
          <select name="categoriaId" defaultValue={libro.categoriaId} required className="w-full p-2 border rounded text-black">
            {categorias.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.nombre}</option>
            ))}
          </select>
        </div>
        
        <div className="flex gap-4 pt-4">
          <button type="submit" className="flex-1 bg-blue-600 text-white p-2 rounded font-bold hover:bg-blue-700 transition">
            Guardar Cambios
          </button>
          <a href="/libros" className="flex-1 text-center bg-gray-100 text-gray-700 p-2 rounded hover:bg-gray-200 transition">
            Cancelar
          </a>
        </div>
      </form>
    </div>
  );
}