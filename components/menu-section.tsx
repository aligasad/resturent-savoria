"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/lib/cart-context"
import { Search, Plus } from "lucide-react"
import { db } from "@/lib/firebase"
import { collection, getDocs } from "firebase/firestore"

// const menuItems = [
//   {
//     id: 4,
//     name: "Spicy Tuna Tartare",
//     category: "Starters",
//     price: 18,
//     description: "Fresh tuna with avocado, cucumber, and sriracha aioli",
//     image: "/tuna-tartare-fine-dining.jpg",
//     isVegetarian: false,
//     isSpicy: true,
//   },
//   {
//     id: 5,
//     name: "Chocolate Lava Cake",
//     category: "Desserts",
//     price: 12,
//     description: "Warm chocolate cake with molten center, vanilla ice cream",
//     image: "/chocolate-lava-cake.png",
//     isVegetarian: true,
//     isSpicy: false,
//   },
//   {
//     id: 6,
//     name: "Craft Beer Selection",
//     category: "Beverages",
//     price: 8,
//     description: "Rotating selection of local craft beers",
//     image: "/craft-beer-selection.png",
//     isVegetarian: true,
//     isSpicy: false,
//   },
//   {
//     id: 7,
//     name: "Wagyu Beef Tenderloin",
//     category: "Main Course",
//     price: 65,
//     description: "Premium wagyu beef with roasted vegetables and red wine reduction",
//     image: "/wagyu-beef-fine-dining.jpg",
//     isVegetarian: false,
//     isSpicy: false,
//   },
//   {
//     id: 8,
//     name: "Signature Cocktail",
//     category: "Beverages",
//     price: 14,
//     description: "House special with premium spirits and fresh ingredients",
//     image: "/signature-cocktail-restaurant.jpg",
//     isVegetarian: true,
//     isSpicy: false,
//   },
// ]



// Mock menu data - in real app this would come from Firestore
const categories = ["All", "Starters", "Main Course", "Desserts", "Beverages"]

export function MenuSection() {
  const [menuItems, setMenuItems] = useState<any[]>([])
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchTerm, setSearchTerm] = useState("")
  const { dispatch } = useCart()

  useEffect(() => {
    async function fetchMenuItems() {
      const snapshot = await getDocs(collection(db, "menuItems"))
      const items = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))
      setMenuItems(items)
    }
    fetchMenuItems()
  }, [])

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const addToCart = (item: any) => {
    dispatch({
      type: "ADD_ITEM",
      payload: {
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
        category: item.category,
      },
    })
  }

  return (
    <section id="menu" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-balance">
            Our <span className="text-orange-600">Menu</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto text-pretty">
            Discover our carefully curated selection of dishes, crafted with the finest ingredients
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            {/* Search */}
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                type="text"
                placeholder="Search dishes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 h-12 border-gray-300 focus:border-orange-500 focus:ring-orange-500"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category)}
                  className={
                    selectedCategory === category
                      ? "bg-orange-600 hover:bg-orange-700 text-white"
                      : "border-orange-600 text-orange-600 hover:bg-orange-50"
                  }
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <Card key={item.id} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
              <div className="relative overflow-hidden">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  {item.isVegetarian && (
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Vegetarian</Badge>
                  )}
                  {item.isSpicy && <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Spicy</Badge>}
                </div>
              </div>

              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-semibold text-gray-900 group-hover:text-orange-600 transition-colors">
                    {item.name}
                  </h3>
                  <span className="text-2xl font-bold text-orange-600">${item.price}</span>
                </div>

                <p className="text-gray-600 mb-4 text-sm leading-relaxed">{item.description}</p>

                <div className="flex justify-between items-center">
                  <Badge variant="outline" className="text-xs">
                    {item.category}
                  </Badge>

                  <Button
                    size="sm"
                    className="bg-orange-600 hover:bg-orange-700 text-white group/btn"
                    onClick={() => addToCart(item)}
                  >
                    <Plus className="h-4 w-4 mr-1 group-hover/btn:rotate-90 transition-transform" />
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No dishes found matching your criteria.</p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm("")
                setSelectedCategory("All")
              }}
              className="mt-4 border-orange-600 text-orange-600 hover:bg-orange-50"
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
