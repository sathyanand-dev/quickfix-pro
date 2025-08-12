import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const mechanic = await prisma.mechanic.findUnique({
      where: { id: params.id },
      include: {
        services: true,
        bookings: true,
        reviews: true,
        _count: {
          select: {
            bookings: true,
            services: true,
            reviews: true
          }
        }
      }
    });

    if (!mechanic) {
      return NextResponse.json(
        { error: 'Mechanic not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(mechanic);
  } catch (error) {
    console.error('Error fetching mechanic:', error);
    return NextResponse.json(
      { error: 'Failed to fetch mechanic' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { 
      name, 
      email, 
      phone, 
      specialties, 
      experience, 
      location, 
      pricePerHour, 
      availability, 
      verified 
    } = body;

    // Check if mechanic exists
    const existingMechanic = await prisma.mechanic.findUnique({
      where: { id: params.id }
    });

    if (!existingMechanic) {
      return NextResponse.json(
        { error: 'Mechanic not found' },
        { status: 404 }
      );
    }

    // Check if email is being changed and if it's already taken
    if (email && email !== existingMechanic.email) {
      const emailTaken = await prisma.mechanic.findUnique({
        where: { email }
      });

      if (emailTaken) {
        return NextResponse.json(
          { error: 'Email already taken by another mechanic' },
          { status: 409 }
        );
      }
    }

    // Update the mechanic
    const mechanic = await prisma.mechanic.update({
      where: { id: params.id },
      data: {
        ...(name && { name }),
        ...(email && { email }),
        ...(phone && { phone }),
        ...(specialties && { specialties }),
        ...(experience !== undefined && { experience: parseInt(experience) }),
        ...(location && { location }),
        ...(pricePerHour !== undefined && { pricePerHour: parseFloat(pricePerHour) }),
        ...(availability && { availability }),
        ...(verified !== undefined && { verified })
      },
      include: {
        services: true,
        reviews: true,
        _count: {
          select: {
            bookings: true,
            services: true,
            reviews: true
          }
        }
      }
    });

    return NextResponse.json(mechanic);
  } catch (error) {
    console.error('Error updating mechanic:', error);
    return NextResponse.json(
      { error: 'Failed to update mechanic' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Check if mechanic exists
    const existingMechanic = await prisma.mechanic.findUnique({
      where: { id: params.id },
      include: {
        _count: {
          select: {
            bookings: true,
            services: true
          }
        }
      }
    });

    if (!existingMechanic) {
      return NextResponse.json(
        { error: 'Mechanic not found' },
        { status: 404 }
      );
    }

    // Check if mechanic has related data
    if (existingMechanic._count.bookings > 0 || existingMechanic._count.services > 0) {
      return NextResponse.json(
        { error: 'Cannot delete mechanic with existing bookings or services. Please remove them first.' },
        { status: 400 }
      );
    }

    // Delete the mechanic
    await prisma.mechanic.delete({
      where: { id: params.id }
    });

    return NextResponse.json({ message: 'Mechanic deleted successfully' });
  } catch (error) {
    console.error('Error deleting mechanic:', error);
    return NextResponse.json(
      { error: 'Failed to delete mechanic' },
      { status: 500 }
    );
  }
}
