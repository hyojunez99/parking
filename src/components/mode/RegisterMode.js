import { useState } from "react";
import { useParking } from "../../contexts/ParkingContext";

const RegisterMode = () => {
  //useParking에서 fetchRegister 받아오기
  const { fetchRegister } = useParking();

  // const [carnum, setCarnum] = useState("");
  // const [ownerName, setOwnerName] = useState("");
  // const [phone, setPhone] = useState("");
  // const [type, setType] = useState("VISITOR");

  // ↑ 한번에 객체로 처리 가능 ↓

  const [form, setForm] = useState({
    carNum: "",
    ownerName: "",
    phone: "",
    type: "VISITOR",
  });

  const handleChange = (e) => {
    const item = { ...form, [e.target.name]: e.target.value };
    setForm(item);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchRegister(form);
  };

  return (
    <form className="register-mode" onSubmit={handleSubmit}>
      <h3>등록</h3>
      <div>
        <input
          name="carNum"
          placeholder="차량번호(예:12가3456)"
          value={form.carNum}
          onChange={handleChange}
        />
        <input
          name="ownerName"
          placeholder="이름"
          value={form.ownerName}
          onChange={handleChange}
        />
        <input
          name="phone"
          placeholder="연락처"
          value={form.phone}
          onChange={handleChange}
        />
        <select name="type" value={form.type} onChange={handleChange}>
          <option value={"VISITOR"}>1일 방문권</option>
          <option value={"SEASON"}>1개월 정기권</option>
        </select>
        <button type="submit">등록</button>
      </div>
    </form>
  );
};

export default RegisterMode;
