'use client'

import { useState } from 'react'
import { SessionCard } from './SessionCard'
import { Session } from '@prisma/client'

interface SessionWithRelations extends Session {
    room: { id: string; name: string } | null
    speakers: { speaker: { id: string; name: string; photo: string | null } }[]
}

interface SessionGridProps {
    sessions: SessionWithRelations[]
}

export function SessionGrid({ sessions }: SessionGridProps) {
    const [selectedRoom, setSelectedRoom] = useState<string>('')
    const [selectedSpeaker, setSelectedSpeaker] = useState<string>('')

    const allRooms = [...new Set(sessions.map(s => s.room?.name).filter(Boolean))] as string[]
    const allSpeakers = [...new Set(sessions.flatMap(s => s.speakers.map(sp => sp.speaker.name)))] as string[]

    const sortedSessions = [...sessions].sort((a, b) =>
        a.startTime.getTime() - b.startTime.getTime()
    )

    const filteredSessions = sortedSessions.filter(session => {
        const matchRoom = selectedRoom ? session.room?.name === selectedRoom : true
        const matchSpeaker = selectedSpeaker ? session.speakers.some(sp => sp.speaker.name === selectedSpeaker) : true
        return matchRoom && matchSpeaker
    })

    const displayRooms = selectedRoom ? [selectedRoom] : allRooms

    return (
        <div>
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                <div className="flex-1">
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Filtrer par Salle</label>
                    <select
                        value={selectedRoom}
                        onChange={(e) => setSelectedRoom(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 text-gray-800 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                    >
                        <option value="">Toutes les salles</option>
                        {allRooms.map(room => (
                            <option key={room} value={room}>{room}</option>
                        ))}
                    </select>
                </div>
                <div className="flex-1">
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Filtrer par Intervenant</label>
                    <select
                        value={selectedSpeaker}
                        onChange={(e) => setSelectedSpeaker(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 text-gray-800 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                    >
                        <option value="">Tous les intervenants</option>
                        {allSpeakers.map(speaker => (
                            <option key={speaker} value={speaker}>{speaker}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Grid */}
            {filteredSessions.length === 0 ? (
                <p className="text-gray-500 text-center py-8">Aucune session ne correspond à vos critères.</p>
            ) : displayRooms.length === 0 ? (
                <div className="space-y-4">
                    {filteredSessions.map((session) => (
                        <SessionCard key={session.id} session={session} variant="horizontal" />
                    ))}
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <div className="min-w-[800px]">
                        <div className="grid grid-cols-[120px_repeat(auto-fit,minmax(200px,1fr))] mb-4">
                            <div className="font-semibold text-gray-600">Horaire</div>
                            {displayRooms.map(room => (
                                <div key={room} className="font-semibold text-gray-600 px-4">
                                    {room}
                                </div>
                            ))}
                        </div>

                        {[...new Set(filteredSessions.map(s => s.startTime.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })))].map(timeSlot => (
                            <div key={timeSlot} className="grid grid-cols-[120px_repeat(auto-fit,minmax(200px,1fr))] mb-4">
                                <div className="text-sm text-gray-500 pt-4">{timeSlot}</div>
                                {displayRooms.map(room => {
                                    const session = filteredSessions.find(
                                        s => s.room?.name === room &&
                                            s.startTime.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) === timeSlot
                                    )
                                    return (
                                        <div key={`${room}-${timeSlot}`} className="px-2">
                                            {session && <SessionCard session={session} variant="compact" />}
                                        </div>
                                    )
                                })}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}