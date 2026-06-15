export default function LogoutButton() {
  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <button style={styles.btn} onClick={logout}>
      Logout
    </button>
  );
}

const styles = {
  btn: {
    position: "absolute",
    top: "15px",
    right: "15px",
    background: "#ef4444",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "8px",
    cursor: "pointer"
  }
};