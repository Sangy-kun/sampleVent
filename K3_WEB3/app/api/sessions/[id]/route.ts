import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function GET(_: Request, { params }: { params: { id: string } }) {
    const session = await prisma.session.findUnique({
        where: { id: params.id },
        include: {
            room: true,
            event: true,
            speakers: { include: { speaker: true } },
            questions: { orderBy: { upvotes: "desc" } },
        },
    })
    if (!session) return NextResponse.json({ error: "Not found" }, { status: 404 })
    return NextResponse.json(session)
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
    const body = await req.json()
    const { speakerIds, ...data } = body

    // Update basic data and reset speakers
    await prisma.sessionSpeaker.deleteMany({
        where: { sessionId: params.id }
    })

    const session = await prisma.session.update({ 
        where: { id: params.id }, 
        data: {
            ...data,
            ...(speakerIds && {
                speakers: {
                    create: speakerIds.map((id: string) => ({ speakerId: id }))
                }
            })
        } 
    })
    return NextResponse.json(session)
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
    await prisma.session.delete({ where: { id: params.id } })
    return NextResponse.json({ message: "Deleted" })
}