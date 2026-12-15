import Image from "@modules/common/components/store-image"

type GalleryImage = { id: string; url: string }

export default function ImageGallery({ images, title }: { images: GalleryImage[]; title: string }) {
  if (!images.length) {
    return <div className="velora-detail-photo velora-detail-photo-empty">Product photography coming soon</div>
  }

  return (
    <div className="velora-detail-photos" aria-label="Product photos">
      {images.map((image, index) => (
        <div key={image.id} className="velora-detail-photo">
          <Image
            src={image.url}
            alt={images.length === 1 ? title : `${title}, view ${index + 1}`}
            preload={index === 0}
            fill
            sizes="(max-width: 767px) 100vw, 52vw"
          />
        </div>
      ))}
    </div>
  )
}
