'use server';

import { prisma } from './prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

// 1. CREAR LIBRO (CREATE)
export async function crearLibro(formData: FormData) {
  const titulo = formData.get('titulo') as string;
  const autor = formData.get('autor') as string;
  const anio = parseInt(formData.get('anio') as string);
  const editorial = formData.get('editorial') as string;
  const categoriaId = parseInt(formData.get('categoriaId') as string);

  try {
    await prisma.libro.create({
      data: { titulo, autor, anio, editorial, categoriaId },
    });
  } catch (error) {
    console.error("Error al crear libro:", error);
  }

  revalidatePath('/libros');
  redirect('/libros');
}

// 2. EDITAR LIBRO (UPDATE)
export async function editarLibro(formData: FormData) {
  const id = parseInt(formData.get('id') as string);
  const titulo = formData.get('titulo') as string;
  const autor = formData.get('autor') as string;
  const anio = parseInt(formData.get('anio') as string);
  const editorial = formData.get('editorial') as string;
  const categoriaId = parseInt(formData.get('categoriaId') as string);

  try {
    await prisma.libro.update({
      where: { id },
      data: { titulo, autor, anio, editorial, categoriaId },
    });
  } catch (error) {
    console.error("Error al actualizar libro:", error);
    // Si falla porque el registro no existe, podrías manejarlo aquí
  }

  revalidatePath('/libros');
  redirect('/libros');
}

// 3. ELIMINAR LIBRO (DELETE)
export async function eliminarLibro(formData: FormData) {
  const id = parseInt(formData.get('id') as string);

  try {
    await prisma.libro.delete({
      where: { id },
    });
  } catch (error) {
    console.error("Error al eliminar libro:", error);
  }

  revalidatePath('/libros');
  // No necesitamos redirect aquí porque ya estamos en /libros
}