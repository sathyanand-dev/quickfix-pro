import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const vehicles = await prisma.vehicle.findMany({
      include: {
        user: { select: { name: true, email: true } },
        maintenanceHistory: {
          orderBy: { date: 'desc' },
          take: 3,
        },
        _count: { select: { bookings: true } },
      },
      orderBy: { updatedAt: 'desc' },
    });

    return NextResponse.json(vehicles);
  } catch (error) {
    console.error('Error fetching vehicles:', error);
    return NextResponse.json(
      { error: 'Failed to fetch vehicles' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { make, model, year, licensePlate, color, mileage, vin, userId } = body;

    const vehicle = await prisma.vehicle.create({
      data: {
        make,
        model,
        year,
        licensePlate,
        color,
        mileage,
        vin,
        userId,
      },
      include: {
        user: { select: { name: true, email: true } },
      },
    });

    return NextResponse.json(vehicle, { status: 201 });
  } catch (error) {
    console.error('Error creating vehicle:', error);
    return NextResponse.json(
      { error: 'Failed to create vehicle' },
      { status: 500 }
    );
  }
}
