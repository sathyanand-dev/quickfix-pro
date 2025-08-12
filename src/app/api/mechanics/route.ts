import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const mechanics = await prisma.mechanic.findMany({
      include: {
        services: { select: { name: true, category: true, basePrice: true } },
        reviews: { select: { rating: true } },
        _count: { select: { bookings: true, services: true } },
      },
      orderBy: { rating: 'desc' },
    });

    return NextResponse.json(mechanics);
  } catch (error) {
    console.error('Error fetching mechanics:', error);
    return NextResponse.json(
      { error: 'Failed to fetch mechanics' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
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
      availability = 'available', 
      verified = false 
    } = body;

    // Validate required fields
    if (!name || !email || !phone || !specialties || !location) {
      return NextResponse.json(
        { error: 'Missing required fields: name, email, phone, specialties, location' },
        { status: 400 }
      );
    }

    // Check if email already exists
    const existingMechanic = await prisma.mechanic.findUnique({
      where: { email }
    });

    if (existingMechanic) {
      return NextResponse.json(
        { error: 'Mechanic with this email already exists' },
        { status: 409 }
      );
    }

    // Create the mechanic
    const mechanic = await prisma.mechanic.create({
      data: {
        name,
        email,
        phone,
        specialties,
        experience: parseInt(experience) || 0,
        location,
        pricePerHour: parseFloat(pricePerHour) || 0,
        availability,
        verified
      },
      include: {
        services: { select: { name: true, category: true, basePrice: true } },
        reviews: { select: { rating: true } },
        _count: { select: { bookings: true, services: true } },
      }
    });

    return NextResponse.json(mechanic, { status: 201 });
  } catch (error) {
    console.error('Error creating mechanic:', error);
    return NextResponse.json(
      { error: 'Failed to create mechanic' },
      { status: 500 }
    );
  }
}
