import { useState } from 'react'
import { Target, FileText, BookText, CircleDollarSign ,UserRoundSearch, Search, Calendar, Edit, Trash2, Pencil   } from 'lucide-react';



function App() {

  const paymentRecords = [  
    {
      id: 1,
      employer: 'ABC Manufacturer',
      amount: '$1,000.00',
      paymentType: 'Check',
    },
    {
      id: 2,
      employer: 'XYZ Corporation',
      amount: '$500.00',
      paymentType: 'Credit Card',
    },
    {
      id: 3,
      employer: 'Acme Inc.',
      amount: '$750.00',
      paymentType: 'Bank Transfer',
    },
    {
      id: 4,
      employer: 'Global Solutions',
      amount: '$1,200.00',
      paymentType: 'Cash',
    },  
  ]
  return (
    <>
    <div className="p-4">
      {/* first section */}
        <div className="flex justify-around items-center gap-4 bg-blue-50 p-4 rounded-lg max-w-6xl">
          <div className="flex items-center gap-3  border-r-1 border-gray-300 pr-6">
            <Target className="font-medium text-blue-500" />
            <div>
              <p className="font-medium text-blue-500">Target</p>
              <p className="text-sm text-gray-600">Expected Payment Records</p>
            </div>
          </div>
          <div >
            <p className="font-medium text-black">Total Records</p>
            <p className="font-medium text-blue-500">$4</p>
          </div>
          <div className="font-medium text-black">
            <p>Total Amount Received</p>
            <p className="font-medium text-blue-500">$5,0000.00</p>
          </div>
          <div className="font-medium text-black">
            <p>Union Bank Account</p>
            <p className="font-medium text-blue-500">Wells Fargo Bank, N.a (EE Self-pay Retirement)</p>
          </div>
          <div>
            <button className="bg-transparent border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white font-medium px-4 py-2 rounded-md">Change Target</button>
          </div>

        </div>

        {/* second section */}
        <div className="ml-7  flex items-center gap-4 ">

          <div className="flex items-center gap-3 mt-4 border-r-1 border-gray-300 pr-4">
            <FileText className="font-medium text-blue-500" />
            <div>
              <p className="font-medium text-blue-500">Current Summary</p>
              <p className="text-sm text-gray-600">Computed Values Based On Payment Records</p>
            </div>
          </div>

          <div className="flex items-center gap-3 mt-4 border-[1.9px] border-gray-300 p-2 rounded-lg min-w-[250px]">
            <div className="bg-blue-100 p-2 rounded-lg">

            <BookText className="font-medium text-blue-500 " />
            </div>
            <div  >
              <p className="font-medium text-black">Payment Records</p>
              <p className="font-medium text-blue-500">0 of 4</p>
            </div>
          </div>

          <div className="flex items-center gap-3 mt-4 border-[1.9px] border-gray-300 p-2 rounded-lg min-w-[250px]">
            <div className="bg-blue-100 p-2 rounded-lg">

            <CircleDollarSign  className="font-medium text-blue-500" />
            </div>
            <div>
              <p className="font-medium text-black">Total Amount Received</p>
              <p className="font-medium text-blue-500">$0</p>
            </div>
          </div>
        </div>


        <div className="flex gap-2 items-start w-full" >
          {/* employer information */}

          <div className="border border-gray-300 p-4 rounded-lg mt-4 min-w-[60%]">
            <div className="flex items-center gap-3">
              <UserRoundSearch className='font-medium text-blue-500'  />
              <p className="font-medium text-blue-500">Employer Information</p>
            </div>


            <div className="flex items-end gap-3 mt-4">

              <div>
                <p className="font-medium text-gray-700">Employee ID*</p>

                <div className="relative" >
                  <Search className="absolute left-3 top-[25.5px] transform -translate-y-1/2 text-gray-400 w-4 h-4 " 
                  
                  />
                <input type="text" type="text" className="border border-gray-300 p-2 rounded-lg w-full mt-1 pl-9" placeholder="Enter Employee ID" />
                </div>

              </div>

              <div>
                <p className="font-medium text-gray-700">Employee Name*</p>
                <div className="relative" >
                  <Search className="absolute left-3 top-[25.5px] transform -translate-y-1/2 text-gray-400 w-4 h-4 " 
                  
                  />
                  <input type="text" className="border border-gray-300 p-2 rounded-lg w-full mt-1 pl-9" placeholder="Enter Employee Name" />

                </div>
              </div>

              <div>
                <button className="bg-transparent border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white font-medium px-4 py-2 rounded-md">+ New Employee</button>
              </div>

            </div>

             <div className="mt-6" >
              <div className="flex items-center gap-3" >
                <UserRoundSearch className='font-medium text-blue-500'  />
                <p className="font-medium text-blue-500">Payment Details</p>

              </div>

                <p className="font-medium text-gray-700 mt-4">Payment Type*</p>
                <button className="bg-transparent border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white font-medium px-4 py-2 rounded-md mt-3">+ Check</button>
            </div>

            <div className="flex items-center gap-6">
              <div>
                <p className="font-medium text-gray-700 mt-4">Payment Reference No</p>
                <input type="text" className="border border-gray-300 p-2 rounded-lg w-full mt-1" placeholder="Enter Payment Reference No" />
              </div>
              <div>
                <p className="font-medium text-gray-700 mt-4">Amount Received*</p>
                <input type="text" className="border border-gray-300 p-2 rounded-lg w-full mt-1" placeholder="Enter Payment Reference No" />
              </div>
            </div>


            <div className="flex items-center gap-6">
              <div>
                <p className="font-medium text-gray-700 mt-4">Received Date*</p>
                <div  className="relative" >
                  <input type="text" className="border border-gray-300 p-2 rounded-lg w-full mt-1 "  />
                  <Calendar className="absolute right-3 top-[25.5px] transform -translate-y-1/2 w-4 h-4 text-blue-500 "
                  />
                </div>
              </div>
              <div>
                <p className="font-medium text-gray-700 mt-4">Postmark Date*</p>
                <div  className="relative" >
                  <input type="text" className="border border-gray-300 p-2 rounded-lg w-full mt-1 "  />
                  <Calendar className="absolute right-3 top-[25.5px] transform -translate-y-1/2 w-4 h-4 text-blue-500 "
                  />
                </div>
              </div>
              
              <div className="flex items-center gap-6">

              <div>
                <p className="font-medium text-gray-700 mt-4">Deposit Date*</p>
                <div  className="relative" >
                  <input type="text" className="border border-gray-300 p-2 rounded-lg w-full mt-1 "  />
                  <Calendar className="absolute right-3 top-[25.5px] transform -translate-y-1/2 w-4 h-4 text-blue-500 "
                  />
                </div>
              </div>
              
            </div>
            </div>


            <div className="flex items-center gap-3 mt-4">
              <UserRoundSearch className='font-medium text-blue-500'  />
              <p className="font-medium text-blue-500">Additional Information</p>
            </div>

            <div>
              <textarea className="border border-gray-300 p-2 rounded-lg w-full mt-3" placeholder="Enter Notes" rows={4}></textarea>
            </div>

              <div className="flex justify-end">
                <button className="bg-transparent border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white font-medium px-4 py-2 rounded-md mt-3 ">Add Payment</button>
              </div>
            </div>


            {/* payment entries */}
            <div className="border border-gray-300 p-4 rounded-lg mt-4 min-w-[30%]">

              <div className="flex items-center gap-3 mb-4">
                <UserRoundSearch className='font-medium text-blue-500'  />
                <p className="font-medium text-black-500">Payment Entries</p>
              </div>

              {
                paymentRecords.map((record) => (
                  <div key={record.id} className="flex items-center justify-between gap-3 border border-gray-300 px-4 py-2 rounded-lg mt-2">

                    <div className="flex items-center gap-3">

                      <div className="bg-blue-50 p-2 rounded-full mt-4 w-8 h-8 flex items-center justify-center">
                        <p className='text-blue-600'>{record.id}</p>
                      </div>
                      <div>
                        <p className="font-medium">{record.employer}</p>
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-blue-600">{record.amount}</p>
                          <p className="text-blue-500">{record.paymentType}</p>
                        </div>
                      
                      </div>

                    </div>

                    <div className="flex items-center gap-3">
                        <Pencil className="text-blue-500 w-5 h-5" />
                        <Trash2 className="text-red-500 w-5 h-5" />
                      </div>
                  </div>
                ))
              } 
                
              
              

            </div>

        </div>

    </div>
    </>
  )
}

export default App
