import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    try {
        const session = await stripe.checkout.sessions.retrieve(id);
        return NextResponse.json({ session });
    } catch (error) {
        console.error('Error retrieving checkout session', error);
        return NextResponse.json({ error: 'Unable to retrieve session' }, { status: 500 });
    }
}
