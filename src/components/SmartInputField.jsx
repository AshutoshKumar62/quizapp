import React, { useRef } from "react";
import { Plus, X } from "lucide-react";

const SmartInputField = ({
  value,
  onChange,
  placeholder,
  images,
  setImages,
}) => {
  const fileInputRef = useRef(null);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const previewURL = URL.createObjectURL(file);

    setImages((prev) => [...prev, { file, url: previewURL }]);

    onChange({
      target: {
        value: value + ` [IMAGE ATTACHED] `,
      },
    });
  };

  const removeImage = (url) => {
    setImages((prev) => prev.filter((img) => img.url !== url));
  };

  return (
    <div className="w-full">
      <div className="relative flex items-center">
        <input
          type="text"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full p-3 rounded-xl border border-white/10 bg-white/5 
                     text-white placeholder-white/50 focus:ring-2 focus:ring-cyan-400 
                     focus:border-cyan-400 transition duration-200 shadow-xl"
        />

        <button
          type="button"
          onClick={() => fileInputRef.current.click()}
          className="absolute right-3 bg-cyan-500 hover:bg-cyan-400 p-2 rounded-xl"
        >
          <Plus className="h-5 w-5 text-white" />
        </button>

        <input
          type="file"
          ref={fileInputRef}
          accept="image/*,.pdf"
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>
      {images.length > 0 && (
        <div className="flex gap-3 mt-3 flex-wrap">
          {images.map((img, index) => (
            <div
              key={index}
              className="relative w-20 h-20 border border-white/20 
                         rounded-xl overflow-hidden"
            >
              <img
                src={img.url}
                className="w-full h-full object-cover"
                alt="preview"
              />
              <button
                onClick={() => removeImage(img.url)}
                className="absolute top-1 right-1 bg-black/60 p-1 rounded-full"
              >
                <X className="h-4 w-4 text-white" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SmartInputField;
