"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, Users, Phone, Mail, CheckCircle, XCircle, AlertCircle } from "lucide-react"
import Link from "next/link"

// Mock reservation data - in real app this would come from Firestore------------------   ----------------  ----------!!!
const mockReservations = [
	{
		id: 1,
		name: "John Smith",
		phone: "(555) 123-4567",
		email: "john@email.com",
		date: "2024-01-15",
		time: "7:00 PM",
		guests: 4,
		status: "pending",
		specialRequests: "Anniversary dinner, window table preferred",
		createdAt: "2024-01-10T10:30:00Z",
	},
	{
		id: 2,
		name: "Sarah Johnson",
		phone: "(555) 987-6543",
		email: "sarah@email.com",
		date: "2024-01-15",
		time: "8:30 PM",
		guests: 2,
		status: "confirmed",
		specialRequests: "",
		createdAt: "2024-01-09T14:20:00Z",
	},
	{
		id: 3,
		name: "Mike Davis",
		phone: "(555) 456-7890",
		email: "mike@email.com",
		date: "2024-01-16",
		time: "6:00 PM",
		guests: 6,
		status: "pending",
		specialRequests: "Vegetarian options needed",
		createdAt: "2024-01-11T09:15:00Z",
	},
	{
		id: 4,
		name: "Emily Wilson",
		phone: "(555) 321-0987",
		email: "emily@email.com",
		date: "2024-01-14",
		time: "7:30 PM",
		guests: 3,
		status: "cancelled",
		specialRequests: "",
		createdAt: "2024-01-08T16:45:00Z",
	},
]

export default function AdminDashboard() {
	const [reservations, setReservations] = useState(mockReservations)
	const [filter, setFilter] = useState("all")

	const updateReservationStatus = (id: number, status: string) => {
		setReservations((prev) =>
			prev.map((reservation) => (reservation.id === id ? { ...reservation, status } : reservation)),
		)
	}

	const filteredReservations = reservations.filter((reservation) => {
		if (filter === "all") return true
		return reservation.status === filter
	})

	const getStatusBadge = (status: string) => {
		switch (status) {
			case "confirmed":
				return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Confirmed</Badge>
			case "pending":
				return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pending</Badge>
			case "cancelled":
				return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Cancelled</Badge>
			default:
				return <Badge variant="outline">{status}</Badge>
		}
	}

	const getStatusIcon = (status: string) => {
		switch (status) {
			case "confirmed":
				return <CheckCircle className="w-5 h-5 text-green-600" />
			case "pending":
				return <AlertCircle className="w-5 h-5 text-yellow-600" />
			case "cancelled":
				return <XCircle className="w-5 h-5 text-red-600" />
			default:
				return null
		}
	}

	const stats = {
		total: reservations.length,
		pending: reservations.filter((r) => r.status === "pending").length,
		confirmed: reservations.filter((r) => r.status === "confirmed").length,
		cancelled: reservations.filter((r) => r.status === "cancelled").length,
	}

	

	return (
		<div className="min-h-screen bg-gray-50">
			{/* Header------------  ------ ------  ------ ------  ------ ------  ------ ------- !!! */}
			<div className="bg-white shadow-sm border-b">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
					<div className="flex justify-between items-center">
						<div>
							<h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
							<p className="text-gray-600 mt-1">Manage restaurant reservations</p>
						</div>
						<Button className="bg-orange-600 hover:bg-orange-700 text-white">Export Data</Button>
					</div>
				</div>
			</div>

			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
				{/* Stats Cards ------ ------ ------ ------ ------ ------ */}
				<div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
					<Card>
						<CardContent className="p-6">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm font-medium text-gray-600">Total Reservations</p>
									<p className="text-3xl font-bold text-gray-900">{stats.total}</p>
								</div>
								<Calendar className="w-8 h-8 text-gray-400" />
							</div>
						</CardContent>
					</Card>

					<Card>
						<CardContent className="p-6">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm font-medium text-gray-600">Pending</p>
									<p className="text-3xl font-bold text-yellow-600">{stats.pending}</p>
								</div>
								<AlertCircle className="w-8 h-8 text-yellow-400" />
							</div>
						</CardContent>
					</Card>

					<Card>
						<CardContent className="p-6">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm font-medium text-gray-600">Confirmed</p>
									<p className="text-3xl font-bold text-green-600">{stats.confirmed}</p>
								</div>
								<CheckCircle className="w-8 h-8 text-green-400" />
							</div>
						</CardContent>
					</Card>

					<Card>
						<CardContent className="p-6">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm font-medium text-gray-600">Cancelled</p>
									<p className="text-3xl font-bold text-red-600">{stats.cancelled}</p>
								</div>
								<XCircle className="w-8 h-8 text-red-400" />
							</div>
						</CardContent>
					</Card>
				</div>

				{/* Filters ----------------------  ----------------------  ---------------------- */}
				<Card className="mb-6">
					<CardContent className="p-6">
						<div className="flex flex-wrap gap-2">
							<Button
								variant={filter === "all" ? "default" : "outline"}
								onClick={() => setFilter("all")}
								className={filter === "all" ? "bg-orange-600 hover:bg-orange-700" : ""}
							>
								All Reservations
							</Button>
							<Button
								variant={filter === "pending" ? "default" : "outline"}
								onClick={() => setFilter("pending")}
								className={filter === "pending" ? "bg-orange-600 hover:bg-orange-700" : ""}
							>
								Pending
							</Button>
							<Button
								variant={filter === "confirmed" ? "default" : "outline"}
								onClick={() => setFilter("confirmed")}
								className={filter === "confirmed" ? "bg-orange-600 hover:bg-orange-700" : ""}
							>
								Confirmed
							</Button>
							<Button
								variant={filter === "cancelled" ? "default" : "outline"}
								onClick={() => setFilter("cancelled")}
								className={filter === "cancelled" ? "bg-orange-600 hover:bg-orange-700" : ""}
							>
								Cancelled
							</Button>
						</div>
					</CardContent>
				</Card>

				{/* Reservations List -------------------  ---------------------  ---------------------- */}
				<div className="space-y-4">
					{filteredReservations.map((reservation) => (
						<Card key={reservation.id} className="hover:shadow-md transition-shadow">
							<CardContent className="p-6">
								<div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
									<div className="flex-1">
										<div className="flex items-center gap-3 mb-2">
											{getStatusIcon(reservation.status)}
											<h3 className="text-lg font-semibold text-gray-900">{reservation.name}</h3>
											{getStatusBadge(reservation.status)}
										</div>

										<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-gray-600">
											<div className="flex items-center gap-2">
												<Calendar className="w-4 h-4" />
												{new Date(reservation.date).toLocaleDateString()}
											</div>
											<div className="flex items-center gap-2">
												<Clock className="w-4 h-4" />
												{reservation.time}
											</div>
											<div className="flex items-center gap-2">
												<Users className="w-4 h-4" />
												{reservation.guests} guests
											</div>
											<div className="flex items-center gap-2">
												<Phone className="w-4 h-4" />
												{reservation.phone}
											</div>
										</div>

										{reservation.specialRequests && (
											<div className="mt-3 p-3 bg-gray-50 rounded-md">
												<p className="text-sm text-gray-700">
													<strong>Special Requests:</strong> {reservation.specialRequests}
												</p>
											</div>
										)}
									</div>

									<div className="flex flex-col sm:flex-row gap-2">
										{reservation.status === "pending" && (
											<>
												<Button
													size="sm"
													className="bg-green-600 hover:bg-green-700 text-white"
													onClick={() => updateReservationStatus(reservation.id, "confirmed")}
												>
													Confirm
												</Button>
												<Button
													size="sm"
													variant="outline"
													className="border-red-600 text-red-600 hover:bg-red-50 bg-transparent"
													onClick={() => updateReservationStatus(reservation.id, "cancelled")}
												>
													Cancel
												</Button>
											</>
										)}
										{reservation.status === "confirmed" && (
											<Button
												size="sm"
												variant="outline"
												className="border-red-600 text-red-600 hover:bg-red-50 bg-transparent"
												onClick={() => updateReservationStatus(reservation.id, "cancelled")}
											>
												Cancel
											</Button>
										)}
										<Button size="sm" variant="outline">
											<Mail className="w-4 h-4 mr-1" />
											Contact
										</Button>
									</div>
								</div>
							</CardContent>
						</Card>
					))}
				</div>

				{filteredReservations.length === 0 && (
					<Card>
						<CardContent className="p-12 text-center">
							<Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
							<p className="text-gray-500 text-lg">No reservations found for the selected filter.</p>
						</CardContent>
					</Card>
				)}
			</div>

			<div className="mb-8 flex justify-end">
				<Link href="/admin/items">
					<Button className="bg-blue-600 hover:bg-blue-700 text-white">Add Items</Button>
				</Link>
			</div>
		</div>
	)
}
