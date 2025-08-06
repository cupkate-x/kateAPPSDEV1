function Button() {
  const handleClick = () => {
    window.open('https://www.facebook.com/k8tkat', '_blank');
  };

  return (
    <button className="cmp-button" onClick={handleClick}>
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_(2019).png"
        alt="Facebook"
        style={{ width: '28px', height: '28px', }}
      />
    </button>
  );
}

export default Button;