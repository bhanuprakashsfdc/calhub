import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function TileCalculator() {
  const [roomLength, setRoomLength] = useState<number>(10);
  const [roomWidth, setRoomWidth] = useState<number>(10);
  const [tileSize, setTileSize] = useState<number>(12);
  const [waste, setWaste] = useState<number>(10);

  const result = useMemo(() => {
    const areaSqFt = roomLength * roomWidth;
    const tileSizeInches = tileSize;
    const tilesPerSqFt = 144 / (tileSizeInches * tileSizeInches);
    const tilesNeeded = areaSqFt * tilesPerSqFt;
    const withWaste = tilesNeeded * (1 + waste / 100);
    
    return { area: areaSqFt, tilesNeeded: Math.ceil(tilesNeeded), withWaste: Math.ceil(withWaste) };
  }, [roomLength, roomWidth, tileSize, waste]);

  return (
    <CalculatorLayout
      title="Tile Calculator"
      description="Calculate tiles needed for floors and walls"
      icon="🔲"
      results={[
        { label: 'Area', value: `${result.area} sq ft`, primary: true },
        { label: 'Tiles Needed', value: `${result.tilesNeeded} tiles` },
        { label: 'With Waste', value: `${result.withWaste} tiles` },
      ]}
    >
      <div className="grid grid-cols-2 gap-4">
        <div><label className="label">Room Length (ft)</label><input type="number" value={roomLength} onChange={(e) => setRoomLength(Number(e.target.value))} className="input-field" /></div>
        <div><label className="label">Room Width (ft)</label><input type="number" value={roomWidth} onChange={(e) => setRoomWidth(Number(e.target.value))} className="input-field" /></div>
        <div><label className="label">Tile Size (inches)</label><input type="number" value={tileSize} onChange={(e) => setTileSize(Number(e.target.value))} className="input-field" /></div>
        <div><label className="label">Waste %</label><input type="number" value={waste} onChange={(e) => setWaste(Number(e.target.value))} className="input-field" /></div>
      </div>
    </CalculatorLayout>
  );
}