import TorchGame from './components/TorchGame';

export default function Home() {
  // Add your image to the public folder and update the path below
  // Supported formats: .jpg, .jpeg, .png, .webp
  const imagePath = '/map.jpg';

  return <TorchGame imageSrc={imagePath} imageAlt="Hidden mystery map" />;
}
