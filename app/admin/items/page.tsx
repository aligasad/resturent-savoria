"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { db } from "@/lib/firebase"
import {
	addDoc,
	collection,
	getDocs,
	deleteDoc,
	doc,
	updateDoc,
} from "firebase/firestore"

export default function ItemsPage() {
	const [items, setItems] = useState<any[]>([])
	const [editingId, setEditingId] = useState<string | null>(null)
	const [editData, setEditData] = useState<any>({})
	const [newItem, setNewItem] = useState({
		name: "",
		category: "",
		price: "",
		description: "",
		image: "",
		isVegetarian: false,
		isSpicy: false,
	})

	// 🔹 Fetch data from Firestore
	useEffect(() => {
		const fetchItems = async () => {
			const querySnapshot = await getDocs(collection(db, "menuItems"))
			const data = querySnapshot.docs.map((doc) => ({
				id: doc.id,
				...doc.data(),
			}))
			setItems(data)
		}
		fetchItems()
	}, [])

	// 🔹 Add new item
	const handleAddItem = async () => {
		if (!newItem.name || !newItem.price || !newItem.category) return
		const docRef = await addDoc(collection(db, "menuItems"), {
			name: newItem.name,
			category: newItem.category,
			price: Number(newItem.price),
			description: newItem.description,
			image: newItem.image,
			isVegetarian: newItem.isVegetarian,
			isSpicy: newItem.isSpicy,
		})
		setItems([
			...items,
			{ id: docRef.id, ...newItem, price: Number(newItem.price) },
		])
		setNewItem({
			name: "",
			category: "",
			price: "",
			description: "",
			image: "",
			isVegetarian: false,
			isSpicy: false,
		})
	}

	// 🔹 Delete item
	const handleDelete = async (id: string) => {
		await deleteDoc(doc(db, "menuItems", id))
		setItems(items.filter((item) => item.id !== id))
	}

	// 🔹 Start editing
	const handleEdit = (item: any) => {
		setEditingId(item.id)
		setEditData(item)
	}

	// 🔹 Save update
	const handleUpdate = async (id: string) => {
		await updateDoc(doc(db, "menuItems", id), editData)
		setItems(items.map((item) => (item.id === id ? { ...item, ...editData } : item)))
		setEditingId(null)
		setEditData({})
	}

	// 🔹 Cancel edit
	const handleCancel = () => {
		setEditingId(null)
		setEditData({})
	}

	// 🔹 Input changes
	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
	) => {
		const { name, value, type, checked } = e.target
		setNewItem((prev) => ({
			...prev,
			[name]: type === "checkbox" ? checked : value,
		}))
	}

	const handleEditChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
	) => {
		const { name, value, type, checked } = e.target
		setEditData((prev: any) => ({
			...prev,
			[name]: type === "checkbox" ? checked : value,
		}))
	}

	return (
		<div className="min-h-screen bg-gray-50 p-8">
			<h1 className="text-2xl font-bold mb-6">Add Menu Item</h1>
			{/* Add Form */}
			<div className="flex flex-col gap-2 mb-4 max-w-lg">
				<input
					type="text"
					name="name"
					placeholder="Name"
					value={newItem.name}
					onChange={handleChange}
					className="border px-2 py-1 rounded"
				/>
				<input
					type="text"
					name="category"
					placeholder="Category"
					value={newItem.category}
					onChange={handleChange}
					className="border px-2 py-1 rounded"
				/>
				<input
					type="number"
					name="price"
					placeholder="Price"
					value={newItem.price}
					onChange={handleChange}
					className="border px-2 py-1 rounded"
				/>
				<textarea
					name="description"
					placeholder="Description"
					value={newItem.description}
					onChange={handleChange}
					className="border px-2 py-1 rounded"
				/>
				<input
					type="text"
					name="image"
					placeholder="Image URL"
					value={newItem.image}
					onChange={handleChange}
					className="border px-2 py-1 rounded"
				/>
				<label className="flex items-center gap-2">
					<input
						type="checkbox"
						name="isVegetarian"
						checked={newItem.isVegetarian}
						onChange={handleChange}
					/>
					Vegetarian
				</label>
				<label className="flex items-center gap-2">
					<input
						type="checkbox"
						name="isSpicy"
						checked={newItem.isSpicy}
						onChange={handleChange}
					/>
					Spicy
				</label>
				<Button className="bg-green-600 text-white mt-2" onClick={handleAddItem}>
					Add Item
				</Button>
			</div>

			{/* Table */}
			<table className="w-full border mt-8">
				<thead>
					<tr className="bg-gray-100">
						<th className="p-2 border">Name</th>
						<th className="p-2 border">Category</th>
						<th className="p-2 border">Price</th>
						<th className="p-2 border">Description</th>
						<th className="p-2 border">Image</th>
						<th className="p-2 border">Vegetarian</th>
						<th className="p-2 border">Spicy</th>
						<th className="p-2 border">Actions</th>
					</tr>
				</thead>
				<tbody>
					{items.map((item: any) => (
						<tr key={item.id}>
							{editingId === item.id ? (
								<>
									<td className="p-2 border">
										<input
											type="text"
											name="name"
											value={editData.name}
											onChange={handleEditChange}
											className="border px-2 py-1 rounded"
										/>
									</td>
									<td className="p-2 border">
										<input
											type="text"
											name="category"
											value={editData.category}
											onChange={handleEditChange}
											className="border px-2 py-1 rounded"
										/>
									</td>
									<td className="p-2 border">
										<input
											type="number"
											name="price"
											value={editData.price}
											onChange={handleEditChange}
											className="border px-2 py-1 rounded"
										/>
									</td>
									<td className="p-2 border">
										<textarea
											name="description"
											value={editData.description}
											onChange={handleEditChange}
											className="border px-2 py-1 rounded"
										/>
									</td>
									<td className="p-2 border">
										<input
											type="text"
											name="image"
											value={editData.image}
											onChange={handleEditChange}
											className="border px-2 py-1 rounded"
										/>
									</td>
									<td className="p-2 border">
										<input
											type="checkbox"
											name="isVegetarian"
											checked={editData.isVegetarian}
											onChange={handleEditChange}
										/>
									</td>
									<td className="p-2 border">
										<input
											type="checkbox"
											name="isSpicy"
											checked={editData.isSpicy}
											onChange={handleEditChange}
										/>
									</td>
									<td className="p-2 border space-x-2">
										<Button
											className="bg-green-500 text-white px-2 py-1"
											onClick={() => handleUpdate(item.id)}
										>
											Save
										</Button>
										<Button
											className="bg-gray-500 text-white px-2 py-1"
											onClick={handleCancel}
										>
											Cancel
										</Button>
									</td>
								</>
							) : (
								<>
									<td className="p-2 border">{item.name}</td>
									<td className="p-2 border">{item.category}</td>
									<td className="p-2 border">{item.price}</td>
									<td className="p-2 border">{item.description}</td>
									<td className="p-2 border">{item.image}</td>
									<td className="p-2 border">
										{item.isVegetarian ? "Yes" : "No"}
									</td>
									<td className="p-2 border">
										{item.isSpicy ? "Yes" : "No"}
									</td>
									<td className="p-2 border space-x-2">
										<Button
											className="bg-blue-500 text-white px-2 py-1"
											onClick={() => handleEdit(item)}
										>
											Update
										</Button>
										<Button
											className="bg-red-500 text-white px-2 py-1"
											onClick={() => handleDelete(item.id)}
										>
											Delete
										</Button>
									</td>
								</>
							)}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	)
}
