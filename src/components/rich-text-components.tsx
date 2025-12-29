import Image from "next/image";
import { urlForImage } from "../../sanity/lib/image";

export const richTextComponents = {
  types: {
    image: ({ value }: any) => {
      const imageSrc = urlForImage(value)
      return (
        <Image
          src={imageSrc}
          alt="post image"
          width={720}
          height={440}
          className="rounded-lg max-h-96"
        />
      )
    },
  },
};
