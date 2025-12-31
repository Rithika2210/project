import React from "react";
export default function Table(){
    <div className='h-[500px] w-[700px] bg-linear-to-bg-'>
        <h1>Fixed Table Header</h1>
        <table>
            <header>
                <tr>
                    <th className="p-2">INVOICE</th>
                    <th className="p-2">CUSTOMER</th>
                    <th className="p-2">SHIP </th>
                    <th className="p-2">PRICE</th>
                    <th className="p-2">PURCHASED PRICE</th>
                    <th className="p-2">STATUS</th>
                </tr>
    <tbody>
        <tr>
            <td>1001</td>
            <td>Rithika</td>
            <td>Germany</td>
            <td>25000</td>
            <td>progress</td>
        </tr>
    </tbody>
            </header>
        </table>
    </div>
}