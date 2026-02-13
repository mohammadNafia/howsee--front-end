"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Upload, X, MapPin, Home, DollarSign, Phone, Globe, Eye, EyeOff, Save } from "lucide-react"
import { ShinyButton } from "@/components/ui/shiny-button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/components/providers/auth-provider"
import { useProperties } from "@/components/providers/property-provider"
import type { Property, PropertyPublishOption } from "@/lib/types/property"

type PropertyFormData = {
  photo360: string | null
  title: string
  address: {
    street: string
    city: string
    state: string
    zip: string
    country: string
  }
  location: {
    latitude: number
    longitude: number
  } | null
  area: number
  price: number
  pricePerMeter: number
  description: string
  contactNumber: string
  publishOption: PropertyPublishOption
}

export default function NewPropertyPage() {
  const router = useRouter()
  const { currentUser, currentCompany, isHydrated } = useAuth()
  const { createProperty } = useProperties()
  const [step, setStep] = useState<"upload" | "details">("upload")
  const [uploadedPhoto360, setUploadedPhoto360] = useState<string | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [formData, setFormData] = useState<PropertyFormData>({
    photo360: null,
    title: "",
    address: {
      street: "",
      city: "",
      state: "",
      zip: "",
      country: "",
    },
    location: null,
    area: 0,
    price: 0,
    pricePerMeter: 0,
    description: "",
    contactNumber: "",
    publishOption: "private",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (!isHydrated) {
    return (
      <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4 py-20 text-center">
        <p className="text-lg text-muted-foreground">Loading...</p>
      </div>
    )
  }

  if (!currentUser || currentUser.role !== "company") {
    return (
      <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4 py-20 text-center">
        <p className="text-lg text-muted-foreground">Access denied. Company access required.</p>
        <ShinyButton onClick={() => router.push("/signin")}>Sign In</ShinyButton>
      </div>
    )
  }

  const processFile = (file: File) => {
    // Validate file type
    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file (JPG, PNG, or WebP)")
      return
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert("File size too large. Please upload an image smaller than 10MB")
      return
    }

    setIsUploading(true)

    try {
      // For MVP, create a data URL (in production, upload to cloud storage)
      const reader = new FileReader()
      
      reader.onloadend = () => {
        const result = reader.result as string
        if (result) {
          setUploadedPhoto360(result)
          setFormData((prev) => ({ ...prev, photo360: result }))
        } else {
          alert("Failed to read the image file. Please try again.")
        }
        setIsUploading(false)
      }

      reader.onerror = () => {
        alert("Error reading the file. Please try again.")
        setIsUploading(false)
      }

      reader.readAsDataURL(file)
    } catch (error) {
      console.error("Error uploading file:", error)
      alert("Failed to upload image. Please try again.")
      setIsUploading(false)
    }
  }

  const handle360PhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    processFile(file)
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
    
    const file = e.dataTransfer.files[0]
    if (file) {
      processFile(file)
    }
  }

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleLocationSelect = (lat: number, lng: number) => {
    setFormData((prev) => ({
      ...prev,
      location: { latitude: lat, longitude: lng },
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!uploadedPhoto360) {
      alert("Please upload a 360° photo first")
      return
    }

    setIsSubmitting(true)

    try {
      if (!currentCompany) {
        alert("Company information not found. Please sign in again.")
        return
      }

      const newProperty = createProperty({
        ...formData,
        companyId: currentCompany.id,
        photo360: uploadedPhoto360,
        propertyType: "residential",
        currency: "IQD",
        location: formData.location || undefined,
        specs: {},
        amenities: [],
        images: [],
        status: formData.publishOption === "public_marketplace" ? "published" : "draft",
        featured: false,
      })

      if (newProperty) {
        router.push(`/company/dashboard?property=${newProperty.id}`)
      } else {
        alert("Failed to create property")
      }
    } catch (error) {
      console.error("Error creating property:", error)
      alert("Failed to create property")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-16 md:py-20 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold">Add New Property</h1>
        <p className="mt-2 text-muted-foreground">
          {step === "upload"
            ? "Step 1: Upload a 360° photo of your property"
            : "Step 2: Fill in property details"}
        </p>
      </div>

      {step === "upload" ? (
        <Card className="border border-white/10 bg-gradient-to-b from-white/5 to-transparent">
          <CardHeader>
            <CardTitle>Upload 360° Photo</CardTitle>
            <CardDescription>
              Upload a 360-degree panoramic photo of your property. This will be used for the 3D virtual tour.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {!uploadedPhoto360 ? (
                <div
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
                    isDragging
                      ? "border-primary bg-primary/10"
                      : "border-primary/30 hover:border-primary/50"
                  }`}
                >
                  <Upload className="h-12 w-12 text-primary mx-auto mb-4" />
                  {isUploading ? (
                    <div className="space-y-2">
                      <p className="text-muted-foreground">Uploading...</p>
                      <div className="h-2 w-full max-w-xs mx-auto bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-primary animate-pulse" style={{ width: "60%" }} />
                      </div>
                    </div>
                  ) : (
                    <>
                      <input
                        id="photo360-upload"
                        type="file"
                        accept="image/jpeg,image/jpg,image/png,image/webp"
                        className="hidden"
                        onChange={handle360PhotoUpload}
                        disabled={isUploading}
                      />
                      <label
                        htmlFor="photo360-upload"
                        className="cursor-pointer inline-block"
                      >
                        <ShinyButton
                          type="button"
                          className="cursor-pointer"
                          disabled={isUploading}
                          onClick={(e) => {
                            e.preventDefault()
                            document.getElementById("photo360-upload")?.click()
                          }}
                        >
                          Choose 360° Photo
                        </ShinyButton>
                      </label>
                      <p className="mt-4 text-sm text-muted-foreground">
                        Supported formats: JPG, PNG, WebP (Max 10MB)
                      </p>
                      <p className="mt-2 text-xs text-muted-foreground">
                        Or drag and drop your image here
                      </p>
                    </>
                  )}
                </div>
              ) : (
                <div className="relative">
                  <div className="relative aspect-video rounded-lg overflow-hidden border border-primary/20">
                    <img
                      src={uploadedPhoto360}
                      alt="360° Property Photo"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <button
                    onClick={() => {
                      setUploadedPhoto360(null)
                      setFormData((prev) => ({ ...prev, photo360: null }))
                    }}
                    className="absolute top-4 right-4 p-2 bg-destructive rounded-full hover:bg-destructive/80 transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}

              {uploadedPhoto360 && (
                <div className="flex justify-end">
                  <ShinyButton onClick={() => setStep("details")}>
                    Continue to Details
                  </ShinyButton>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <Card className="border border-white/10 bg-gradient-to-b from-white/5 to-transparent">
            <CardHeader>
              <CardTitle>Property Information</CardTitle>
              <CardDescription>Fill in the details about your property</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  <Home className="inline h-4 w-4 mr-2" />
                  Property Name
                </label>
                <Input
                  required
                  value={formData.title}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, title: e.target.value }))
                  }
                  placeholder="e.g., Modern Luxury Villa"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    <MapPin className="inline h-4 w-4 mr-2" />
                    Street Address
                  </label>
                  <Input
                    required
                    value={formData.address.street}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        address: { ...prev.address, street: e.target.value },
                      }))
                    }
                    placeholder="123 Main Street"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">City</label>
                  <Input
                    required
                    value={formData.address.city}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        address: { ...prev.address, city: e.target.value },
                      }))
                    }
                    placeholder="بغداد"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">State</label>
                  <Input
                    required
                    value={formData.address.state}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        address: { ...prev.address, state: e.target.value },
                      }))
                    }
                    placeholder="NY"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">ZIP Code</label>
                  <Input
                    required
                    value={formData.address.zip}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        address: { ...prev.address, zip: e.target.value },
                      }))
                    }
                    placeholder="10001"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Country</label>
                  <Input
                    required
                    value={formData.address.country}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        address: { ...prev.address, country: e.target.value },
                      }))
                    }
                    placeholder="USA"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  <MapPin className="inline h-4 w-4 mr-2" />
                  Location (Click on map to set coordinates)
                </label>
                <div className="border border-white/10 rounded-lg p-4 bg-muted/20 min-h-[200px] flex items-center justify-center">
                  <p className="text-muted-foreground text-sm">
                    Map integration coming soon. For now, coordinates will be set automatically from address.
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Area (Square Meters)
                  </label>
                  <Input
                    type="number"
                    required
                    min="0"
                    value={formData.area || ""}
                    onChange={(e) => {
                      const area = parseFloat(e.target.value) || 0
                      setFormData((prev) => ({
                        ...prev,
                        area,
                        pricePerMeter: prev.price > 0 && area > 0 ? prev.price / area : 0,
                      }))
                    }}
                    placeholder="150"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    <DollarSign className="inline h-4 w-4 mr-2" />
                    Price
                  </label>
                  <Input
                    type="number"
                    required
                    min="0"
                    value={formData.price || ""}
                    onChange={(e) => {
                      const price = parseFloat(e.target.value) || 0
                      setFormData((prev) => ({
                        ...prev,
                        price,
                        pricePerMeter: price > 0 && prev.area > 0 ? price / prev.area : 0,
                      }))
                    }}
                    placeholder="500000"
                  />
                </div>
              </div>

              {formData.pricePerMeter > 0 && (
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Price Per Square Meter
                  </label>
                  <Input
                    type="number"
                    value={formData.pricePerMeter.toFixed(2)}
                    disabled
                    className="bg-muted"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium mb-2">
                  <Phone className="inline h-4 w-4 mr-2" />
                  Contact Number
                </label>
                <Input
                  value={formData.contactNumber}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, contactNumber: e.target.value }))
                  }
                  placeholder="+96478000000000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Description
                </label>
                <textarea
                  required
                  value={formData.description}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, description: e.target.value }))
                  }
                  placeholder="Describe your property in detail..."
                  className="w-full min-h-[120px] px-3 py-2 bg-background border border-input rounded-md text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  <Globe className="inline h-4 w-4 mr-2" />
                  Publishing Option
                </label>
                <div className="space-y-2">
                  <label className="flex items-center space-x-2 p-3 border border-white/10 rounded-lg hover:border-primary/30 cursor-pointer">
                    <input
                      type="radio"
                      name="publishOption"
                      value="private"
                      checked={formData.publishOption === "private"}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          publishOption: e.target.value as PropertyPublishOption,
                        }))
                      }
                      className="mr-2"
                    />
                    <div>
                      <p className="font-medium">Private (Your Account Only)</p>
                      <p className="text-sm text-muted-foreground">
                        Only accessible via direct URL. Not visible on platform.
                      </p>
                    </div>
                  </label>
                  <label className="flex items-center space-x-2 p-3 border border-white/10 rounded-lg hover:border-primary/30 cursor-pointer">
                    <input
                      type="radio"
                      name="publishOption"
                      value="company_account"
                      checked={formData.publishOption === "company_account"}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          publishOption: e.target.value as PropertyPublishOption,
                        }))
                      }
                      className="mr-2"
                    />
                    <div>
                      <p className="font-medium">Company Account (Branded)</p>
                      <p className="text-sm text-muted-foreground">
                        Published on your company portfolio page with your branding.
                      </p>
                    </div>
                  </label>
                  <label className="flex items-center space-x-2 p-3 border border-white/10 rounded-lg hover:border-primary/30 cursor-pointer">
                    <input
                      type="radio"
                      name="publishOption"
                      value="public_marketplace"
                      checked={formData.publishOption === "public_marketplace"}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          publishOption: e.target.value as PropertyPublishOption,
                        }))
                      }
                      className="mr-2"
                    />
                    <div>
                      <p className="font-medium">Public Marketplace</p>
                      <p className="text-sm text-muted-foreground">
                        Published on the public e-commerce platform for all visitors to see.
                      </p>
                    </div>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-between">
            <ShinyButton
              type="button"
              onClick={() => setStep("upload")}
              className="bg-muted text-foreground hover:bg-muted/80"
            >
              Back
            </ShinyButton>
            <ShinyButton type="submit" disabled={isSubmitting}>
              <Save className="mr-2 h-4 w-4" />
              {isSubmitting ? "Creating..." : "Create Property"}
            </ShinyButton>
          </div>
        </form>
      )}
    </div>
  )
}
