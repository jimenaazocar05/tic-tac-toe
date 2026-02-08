interface SquareProps {
    children: string | null | boolean;
    updateBoard?: (index: number) => void;
    index?: number;
    isSelected?: boolean;
}


const Square = ({ children, updateBoard, index, isSelected }: SquareProps) => {
    const className = `square ${isSelected ? 'is-selected' : ''}`

    return (
        <div className={className} onClick={() => updateBoard && updateBoard(index!)}>
            {children}
        </div>
    )
}

export default Square;