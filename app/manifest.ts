import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Моменториум",
    short_name: "Моменториум",
    description: "Фото свадеб и мероприятий в одной ленте",
    start_url: "/",
    display: "standalone",
    background_color: "#fafafa",
    theme_color: "#171717",
  };
}
