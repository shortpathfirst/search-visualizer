import React, { useState, useEffect } from 'react'
import { BinaryTreeUtils } from '../../LayeredDraw/BinaryTreeUtils.js'
import { LayeredTreeDraw } from '../../LayeredDraw/LayeredDraw.js'
import './treeStyle.css'

type Position = {
  x: number,
  y: number
}
type Props = {
  sortingArray: number[],
  highlightedBars: number[],
  handleChange: (newVal: number, index: number) => void,
  isDisabled: boolean,
}

const PAD = 35;

function TreeVisual({ sortingArray, highlightedBars, handleChange, isDisabled }: Props) {
  const [treePositions, setTreePos] = useState<Position[]>([]);

  useEffect(() => {
    if (sortingArray.length === 0) {
      setTreePos([]);
      return;
    }
    const binaryHeap = new BinaryTreeUtils(sortingArray);
    const positions: Position[] = [];
    LayeredTreeDraw(binaryHeap, 0, 0, positions);
    setTreePos(positions.slice(0, sortingArray.length));
  }, [sortingArray]);

  if (treePositions.length === 0) {
    return <div className='treeContainer' />;
  }

  const minX = Math.min(...treePositions.map(p => p.x));
  const maxX = Math.max(...treePositions.map(p => p.x));
  const maxY = Math.max(...treePositions.map(p => p.y));
  const vbWidth = (maxX - minX) + PAD * 2;
  const vbHeight = maxY + PAD * 2;

  const posX = (p: Position) => p.x - minX + PAD;
  const posY = (p: Position) => p.y + PAD;

  return (
    <div className='treeContainer' style={{ aspectRatio: `${vbWidth} / ${vbHeight}` }}>
      <svg className='treeSvg' viewBox={`0 0 ${vbWidth} ${vbHeight}`} preserveAspectRatio='none'>
        {treePositions.map((val, i) => {
          const left = treePositions[2 * i + 1];
          const right = treePositions[2 * i + 2];
          return (
            <React.Fragment key={`Edges ${i}`}>
              {left && (
                <line x1={posX(val)} y1={posY(val)} x2={posX(left)} y2={posY(left)} strokeWidth="3" stroke="black" />
              )}
              {right && (
                <line x1={posX(val)} y1={posY(val)} x2={posX(right)} y2={posY(right)} strokeWidth="3" stroke="black" />
              )}
            </React.Fragment>
          );
        })}
      </svg>

      {treePositions.map((val, i) => {
        const isHighlighted = i === highlightedBars[0] || i === highlightedBars[1];
        return (
          <div
            key={`Tree ${i}`}
            className='treeNode'
            style={{
              left: `${(posX(val) / vbWidth) * 100}%`,
              top: `${(posY(val) / vbHeight) * 100}%`,
              backgroundColor: isHighlighted ? 'rgb(204, 189, 161)' : 'orange',
              transform: isHighlighted ? 'scale(1.2)' : 'scale(1)',
            }}
          >
            <input
              key={`Number ${i}`}
              className='number'
              onFocus={() => handleChange(0, i)}
              onChange={ev => { handleChange(+ev.target.value, i) }}
              value={sortingArray[i]}
              type='tel'
              disabled={isDisabled}
            />
          </div>
        );
      })}
    </div>
  )
}

export default TreeVisual