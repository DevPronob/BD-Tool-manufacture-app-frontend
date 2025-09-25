import React from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";

const AddTool = () => {
  const { register, formState: { errors }, handleSubmit,reset } = useForm();

  const imageStorageKey = "dc8eb20c608aca129648d4e9a0c1db4d";

  const onSubmit = async (data) => {
    try {
      const image = data.img[0];
      const formData = new FormData();
      // ✅ include image + name
      formData.append("image", image, image.name);

      const url = `https://api.imgbb.com/1/upload?key=${imageStorageKey}`;
      const res = await fetch(url, {
        method: "POST",
        body: formData,
      });

      const result = await res.json();
      console.log("ImgBB result:", result);

      if (result.success) {
        const img = result.data.url;
        const product = {
          name: data.name,
          price: data.price,
          Available: data.availableQuantity,
          img: img,
          description: data.description,
        };

        console.log("Final Product:", product);

        const saveRes = await fetch("https://bd-mart-manufacture-server-zeta.vercel.app/api/tools", {
          method: "POST",
          headers: {
            "content-type": "application/json",
            authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
          body: JSON.stringify(product),
        });

        const savedData = await saveRes.json();

        Swal.fire({
          position: "top",
          icon: "success",
          title: `${savedData.name} added successfully`,
          showConfirmButton: false,
          timer: 1500,
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Image upload failed",
          text: result.error?.message || "Unavailable image format",
        });
      }
    } catch (error) {
      console.error("Error:", error);
      Swal.fire({
        icon: "error",
        title: "Something went wrong",
        text: error.message,
      });
    }
    reset(data)
  };

  return (
    <div className="flex flex-col items-center justify-center">
      <h2 className="text-3xl my-8">Add Tool</h2>
      <div>
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Name */}
          <div className="form-control w-full max-w-xs">
            <label className="label">
              <span className="label-text">Name</span>
            </label>
            <input
              {...register("name", {
                required: { value: true, message: "Error name" },
              })}
              type="text"
              placeholder="Name"
              className="input input-bordered w-full max-w-xs"
            />
            {errors.name && (
              <span className="text-red-500">{errors.name.message}</span>
            )}
          </div>

          {/* Description */}
          <div className="form-control w-full max-w-xs">
            <label className="label">
              <span className="label-text">Description</span>
            </label>
            <textarea
              {...register("description", {
                required: { value: true, message: "Error description" },
              })}
              type="text"
              placeholder="Description"
              className="input h-[150px] input-bordered w-full max-w-xs"
            />
            {errors.description && (
              <span className="text-red-500">{errors.description.message}</span>
            )}
          </div>

          {/* Price */}
          <div className="form-control w-full max-w-xs">
            <label className="label">
              <span className="label-text">Price</span>
            </label>
            <input
              {...register("price", {
                required: { value: true, message: "Error price" },
              })}
              type="number"
              placeholder="Price"
              className="input input-bordered w-full max-w-xs"
            />
            {errors.price && (
              <span className="text-red-500">{errors.price.message}</span>
            )}
          </div>

          {/* Available Quantity */}
          <div className="form-control w-full max-w-xs">
            <label className="label">
              <span className="label-text">Available Quantity</span>
            </label>
            <input
              {...register("availableQuantity", {
                required: { value: true, message: "Error quantity" },
              })}
              type="number"
              placeholder="Available Quantity"
              className="input input-bordered w-full max-w-xs"
            />
            {errors.availableQuantity && (
              <span className="text-red-500">
                {errors.availableQuantity.message}
              </span>
            )}
          </div>

          {/* Image */}
          <div className="form-control w-full max-w-xs">
            <label className="label">
              <span className="label-text">Photo</span>
            </label>
            <input
              {...register("img", {
                required: { value: true, message: "Error image" },
              })}
              type="file"
              className="file-input file-input-bordered w-full max-w-xs"
            />
            {errors.img && (
              <span className="text-red-500">{errors.img.message}</span>
            )}
          </div>

          <input
            className="btn btn-outline mt-4 w-full max-w-xs"
            value="Add Item"
            type="submit"
          />
        </form>
      </div>
    </div>
  );
};

export default AddTool;
