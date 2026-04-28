import React, { useState,useEffect } from "react";
import api from "../api/axiosConfig";
import "../App.css";
function Revenve() {
  const [name, setName] = useState("Income");
  const [rupees, SetRupees] = useState("");
  const [purpose, SetPurpose] = useState("");
  const [data, setData] = useState([]);
  //console.log(data);
  //console.log(name,rupees)

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!name || !rupees || !purpose){
      alert("please fill the required fields")
    }
    try {
      const response = await api.post("/create/addUser", {
        name,
        rupees,
        purpose,
      });
      //console.log(response.data);
  
      const responses = await api.get("/create/getUser"); 
      setData(responses.data);
    } catch (error) {
      console.log("error:" + error);
    }
  
    setName("")
    SetRupees("")
    SetPurpose("")
    
  };

  const income = data?.filter((item) => item.name == "Income");

  const resultIncome = income.reduce(
    (sum, item) => sum + Number(item.rupees),
    0,
  );
  const expenses = data?.filter((item) => item.name == "Expenses");

  const resultExpenses = expenses.reduce(
    (sum, item) => sum + Number(item.rupees),
    0,
  );
    const finalResults = resultIncome - resultExpenses
  return (
    <div className="section-revenue">
      <h1>BALANCE SHEET</h1>
      <h2>TOTAL:{finalResults}</h2>
      <div className="result-balance">
        <h3>INCOME:{resultIncome}</h3>
      <h3>EXPENSE:{resultExpenses}</h3>
      </div>
      
      <form onSubmit={handleSubmit}>
        <select value={name} onChange={(e) => setName(e.target.value)}>
          <option value="Income">Income</option>
          <option value="Expenses">Expenses</option>
        </select>
        <div className="section-input">
          <input
            type="number"
            placeholder="Add your income/expense"
            value={rupees}
            onChange={(e) => SetRupees(e.target.value)}
          />
          <input
            type="text"
            placeholder="Expense EX:fuel,recharge"
            value={purpose}
            onChange={(e) => SetPurpose(e.target.value)}
          />
        </div>
        <button className="btn-submit">SUBMIT</button>
      </form>
    </div>
  );
}

export default Revenve;
