function Button({ type = "button", onClick, children, style }) {
    return (
        <button type={type} onClick={onClick} style={style}>
            {children}
        </button>

    )
}

export default Button;