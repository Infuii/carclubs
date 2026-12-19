const images = Array.from({ length: 40 }, (_, index) => `cars${index + 1}.jpg`);

const CarImageGallery = () => {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="columns-2 gap-3 sm:columns-3 sm:gap-4 lg:columns-4">
        {images.map((src, index) => (
          <div
            key={src}
            className="mb-3 break-inside-avoid overflow-hidden rounded-xl bg-gray-100 sm:mb-4"
          >
            <img
              src={src}
              alt={`Car ${index + 1}`}
              loading={index < 8 ? "eager" : "lazy"}
              decoding="async"
              className="w-full transition-transform duration-500 hover:scale-[1.03]"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default CarImageGallery;
