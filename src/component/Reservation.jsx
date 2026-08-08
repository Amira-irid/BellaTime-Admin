


function Reservation({titre,reservation}){
    return(
        <div className="bg-white rounded-3xl shadow-lg p-4 md:p-6 w-full min-w-0">
            <h1 className="text-xl md:text-2xl font-bold text-black mb-6">
    {titre}
</h1> 
<div className="w-full overflow-x-auto">
            <table className="w-full min-w-[700px]"> 


      

        <thead>
          <tr className="border-b border-gray-200">

            <th className="text-center p-4 ">Client </th>

            <th className="text-center p-4">Service</th>

            <th className="text-center p-4">Employee</th>

            <th className="text-center p-4">Date</th>

            <th className="text-center p-4">Heure</th>
             <th className="text-center p-4">Prix</th>
              <th className="text-center p-4">Status</th>

          </tr>
        </thead>

        <tbody>
           
          {reservation.map((reservation)=>(
             <tr  key={reservation.id}className="border-b border-gray-100 hover:bg-rose-50">
            <td className="p-4 text-center">{reservation.client}</td>

            <td className="p-4 text-center">{reservation.service}</td>

            <td className="p-4 text-center">{reservation.employee}</td>

            <td className="p-4 text-center">{reservation.date_rdv.split("T")[0]}</td>
            <td className="p-4 text-center">{reservation.heure_rdv}</td>
            <td className="p-4 text-center">{reservation.prix} DA </td>
            <td className="p-4 text-center"><span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-medium">
        {reservation.status}
    </span></td>


          

        

            

            <td className="p-4 text-center">
            </td>

          </tr>
          )

          )

          }

          

        </tbody>

      </table>
      </div>

        </div>

    );
    
}
export default Reservation