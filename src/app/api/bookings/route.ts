import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const bookings = await prisma.booking.findMany({
      include: {
        user: { select: { name: true, email: true } },
        mechanic: { select: { name: true, location: true } },
        vehicle: { select: { make: true, model: true, year: true, licensePlate: true } },
        items: {
          include: {
            service: { select: { name: true, category: true } },
          },
        },
      },
      orderBy: { scheduledAt: 'desc' },
    });

    return NextResponse.json(bookings);
  } catch (error) {
    console.error('Error fetching bookings:', error);
    return NextResponse.json(
      { error: 'Failed to fetch bookings' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, mechanicId, vehicleId, scheduledAt, serviceIds, notes, location } = body;

    // Calculate total cost based on services
    const services = await prisma.service.findMany({
      where: { id: { in: serviceIds } },
    });

    const totalCost = services.reduce((sum, service) => sum + service.basePrice, 0);

    const booking = await prisma.booking.create({
      data: {
        userId,
        mechanicId,
        vehicleId,
        scheduledAt: new Date(scheduledAt),
        status: 'PENDING',
        totalCost,
        notes,
        location,
        items: {
          create: services.map((service) => ({
            serviceId: service.id,
            quantity: 1,
            price: service.basePrice,
          })),
        },
      },
      include: {
        user: { select: { name: true, email: true } },
        mechanic: { select: { name: true, location: true } },
        vehicle: { select: { make: true, model: true, year: true } },
        items: {
          include: {
            service: { select: { name: true, category: true } },
          },
        },
      },
    });

    return NextResponse.json(booking, { status: 201 });
  } catch (error) {
    console.error('Error creating booking:', error);
    return NextResponse.json(
      { error: 'Failed to create booking' },
      { status: 500 }
    );
  }
}
