import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const stats = await Promise.all([
      prisma.user.count(),
      prisma.vehicle.count(),
      prisma.booking.count(),
      prisma.mechanic.count(),
      prisma.service.count(),
    ]);

    const [userCount, vehicleCount, bookingCount, mechanicCount, serviceCount] = stats;

    // Get recent bookings
    const recentBookings = await prisma.booking.findMany({
      take: 5,
      orderBy: { scheduledAt: 'desc' },
      include: {
        user: { select: { name: true } },
        mechanic: { select: { name: true } },
        vehicle: { select: { make: true, model: true, year: true } },
      },
    });

    // Get upcoming bookings
    const upcomingBookings = await prisma.booking.findMany({
      where: {
        scheduledAt: {
          gte: new Date(),
        },
        status: 'PENDING',
      },
      take: 3,
      orderBy: { scheduledAt: 'asc' },
      include: {
        user: { select: { name: true } },
        mechanic: { select: { name: true } },
        vehicle: { select: { make: true, model: true, year: true } },
      },
    });

    // Calculate revenue (completed bookings)
    const revenueData = await prisma.booking.aggregate({
      where: { status: 'COMPLETED' },
      _sum: { totalCost: true },
    });

    return NextResponse.json({
      stats: {
        users: userCount,
        vehicles: vehicleCount,
        bookings: bookingCount,
        mechanics: mechanicCount,
        services: serviceCount,
        revenue: revenueData._sum.totalCost || 0,
      },
      recentBookings,
      upcomingBookings,
    });
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch dashboard data' },
      { status: 500 }
    );
  }
}
