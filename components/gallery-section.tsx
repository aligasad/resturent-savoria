"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

// Mock gallery data - in real app this would come from Firebase Storage
const galleryImages = [
  {
    id: 1,
    src: "/restaurant-interior-elegant-dining.jpg",
    alt: "Elegant dining room with warm lighting",
    category: "Interior",
  },
  {
    id: 2,
    src: "/chef-plating-gourmet-dish.jpg",
    alt: "Chef carefully plating a gourmet dish",
    category: "Kitchen",
  },
  {
    id: 3,
    src: "/signature-pasta-dish-closeup.jpg",
    alt: "Close-up of signature pasta dish",
    category: "Food",
  },
  {
    id: 4,
    src: "/wine-cellar-restaurant.jpg",
    alt: "Restaurant wine cellar with premium bottles",
    category: "Interior",
  },
  {
    id: 5,
    src: "/outdoor-patio-dining.jpg",
    alt: "Outdoor patio dining area at sunset",
    category: "Exterior",
  },
  {
    id: 6,
    src: "/dessert-presentation-fine-dining.jpg",
    alt: "Artistic dessert presentation",
    category: "Food",
  },
  {
    id: 7,
    src: "/bar-area-craft-cocktails.jpg",
    alt: "Bar area with craft cocktail preparation",
    category: "Interior",
  },
  {
    id: 8,
    src: "/fresh-ingredients-kitchen.jpg",
    alt: "Fresh ingredients in restaurant kitchen",
    category: "Kitchen",
  },
  {
    id: 9,
    src: "/private-dining-room.jpg",
    alt: "Private dining room for special occasions",
    category: "Interior",
  },
]

const categories = ["All", "Food", "Interior", "Kitchen", "Exterior"]

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const filteredImages = galleryImages.filter((image) => {
    if (selectedCategory === "All") return true
    return image.category === selectedCategory
  })

  const openLightbox = (imageId: number) => {
    setSelectedImage(imageId)
  }

  const closeLightbox = () => {
    setSelectedImage(null)
  }

  const navigateImage = (direction: "prev" | "next") => {
    if (selectedImage === null) return

    const currentIndex = filteredImages.findIndex((img) => img.id === selectedImage)
    let newIndex

    if (direction === "prev") {
      newIndex = currentIndex > 0 ? currentIndex - 1 : filteredImages.length - 1
    } else {
      newIndex = currentIndex < filteredImages.length - 1 ? currentIndex + 1 : 0
    }

    setSelectedImage(filteredImages[newIndex].id)
  }

  const selectedImageData = selectedImage ? filteredImages.find((img) => img.id === selectedImage) : null

  return (
    <section id="gallery" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-balance">
            Our <span className="text-orange-600">Gallery</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto text-pretty">
            Take a visual journey through our restaurant, from our elegant dining spaces to our culinary creations
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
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

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image) => (
            <Card
              key={image.id}
              className="group cursor-pointer overflow-hidden hover:shadow-xl transition-all duration-300"
              onClick={() => openLightbox(image.id)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="bg-white/90 text-gray-900 px-3 py-1 rounded-full text-sm font-medium">
                    {image.category}
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage && selectedImageData && (
          <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
            <div className="relative max-w-4xl max-h-full">
              <img
                src={selectedImageData.src || "/placeholder.svg"}
                alt={selectedImageData.alt}
                className="max-w-full max-h-full object-contain"
              />

              {/* Close Button */}
              <Button
                variant="ghost"
                size="sm"
                onClick={closeLightbox}
                className="absolute top-4 right-4 text-white hover:bg-white/20"
              >
                <X className="h-6 w-6" />
              </Button>

              {/* Navigation Buttons */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigateImage("prev")}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:bg-white/20"
              >
                <ChevronLeft className="h-8 w-8" />
              </Button>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigateImage("next")}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:bg-white/20"
              >
                <ChevronRight className="h-8 w-8" />
              </Button>

              {/* Image Info */}
              <div className="absolute bottom-4 left-4 text-white">
                <p className="text-lg font-medium">{selectedImageData.alt}</p>
                <p className="text-sm text-gray-300">{selectedImageData.category}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
