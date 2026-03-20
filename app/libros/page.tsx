import { prisma } from '@/app/lib/prisma';
import { eliminarLibro } from '@/app/lib/actions';
import Link from 'next/link';
import DeleteButton from './DeleteButton';

export default async function LibrosPage() {
  // Consultamos todos los libros incluyendo su categoría y ordenados por título
  const libros = await prisma.libro.findMany({
    include: {
      categoria: true,
    },
    orderBy: {
      titulo: 'asc',
    },
  });

  return (
    <div className="max-w-5xl mx-auto p-6">
      {/* Encabezado con botón para Crear */}
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">Mi Biblioteca</h1>
          <p className="text-gray-500 mt-1">Gestión completa de inventario de libros.</p>
        </div>
        <Link 
          href="/libros/nuevo" 
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-semibold shadow-md transition-all"
        >
          + Añadir Nuevo Libro
        </Link>
      </div>

      {/* Listado de Libros (Read) */}
      <div className="grid gap-6">
        {libros.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border-2 border-dashed border-gray-200">
            <p className="text-gray-400 text-lg">No hay libros registrados aún.</p>
          </div>
        ) : (
          libros.map((libro) => (
            <div 
              key={libro.id} 
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center hover:shadow-md transition-shadow"
            >
              {/* Información del Libro */}
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-3">
                  <h2 className="text-xl font-bold text-blue-900">{libro.titulo}</h2>
                  <span className="bg-blue-50 text-blue-600 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {libro.categoria.nombre}
                  </span>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-sm text-gray-600">
                  <p><span className="font-medium text-gray-400">Autor:</span> {libro.autor}</p>
                  <p><span className="font-medium text-gray-400">Editorial:</span> {libro.editorial}</p>
                  <p><span className="font-medium text-gray-400">Año:</span> {libro.anio}</p>
                </div>
              </div>

              {/* Acciones del CRUD (Update y Delete) */}
              <div className="flex items-center gap-3 mt-4 md:mt-0 border-t md:border-t-0 pt-4 md:pt-0 w-full md:w-auto">
                {/* Botón para Editar (Update) */}
                <Link 
                  href={`/libros/editar/${libro.id}`} 
                  className="flex-1 md:flex-none text-center bg-gray-50 hover:bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors border border-gray-200"
                >
                  Editar
                </Link>
                
                {/* Componente de cliente para Eliminar (Delete) */}
                <DeleteButton id={libro.id} />
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pie de página con contador */}
      <div className="mt-8 pt-6 border-t border-gray-100 text-right">
        <p className="text-sm text-gray-400">
          Libros en total: <span className="font-bold text-gray-600">{libros.length}</span>
        </p>
      </div>
    </div>
  );
}