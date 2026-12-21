import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const email = "demo@ledgerly.app";
  let user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    user = await prisma.user.create({
      data: { name: "Demo Analyst", email, passwordHash: await bcrypt.hash("Ledgerly@123", 12), role: "ADMIN" }
    });
  }
  const count = await prisma.bankCustomer.count({ where: { ownerId: user.id } });
  if (count === 0) {
    const cities = ["Pune", "Mumbai", "Bengaluru", "Delhi", "Hyderabad", "Chennai", "Nagpur"];
    const names = ["Aarav Shah","Isha Patil","Rohan Mehta","Ananya Rao","Kabir Singh","Mira Joshi","Vihaan Kulkarni","Sara Khan","Arjun Nair","Diya Deshmukh","Neil Kapoor","Tara Iyer"];
    const customers = [];
    for (let i=0;i<36;i++) {
      customers.push(await prisma.bankCustomer.create({
        data: {
          ownerId: user.id, customerCode: `CUS-${String(i+1).padStart(4,"0")}`,
          name: names[i % names.length] + (i >= names.length ? ` ${Math.floor(i/names.length)+1}` : ""),
          email: `customer${i+1}@example.com`, phone: `98${String(10000000+i).slice(0,8)}`,
          city: cities[i % cities.length], age: 21 + (i*7)%48,
          accountType: ["Savings","Current","Salary","Premium"][i%4],
          accountStatus: i%13===0 ? "INACTIVE" : "ACTIVE",
          joinedAt: new Date(Date.now() - (i+30)*86400000)
        }
      }));
    }
    const categories = ["Groceries","Utilities","Shopping","Travel","Dining","Healthcare","Transfer","Salary","Entertainment"];
    const types = ["DEBIT","CREDIT"];
    const txs = [];
    for (let i=0;i<150;i++) {
      const customer = customers[i % customers.length];
      const type = i%4===0 ? "CREDIT" : "DEBIT";
      txs.push({
        ownerId: user.id, customerId: customer.id, transactionRef: `TXN-${String(i+1).padStart(5,"0")}`,
        amount: Math.round((250 + ((i*719)%42000))*100)/100, type,
        category: type==="CREDIT" ? (i%8===0 ? "Salary":"Transfer") : categories[i%7],
        channel: ["UPI","CARD","NET_BANKING","ATM"][i%4],
        status: i%29===0 ? "PENDING" : "COMPLETED", city: customer.city,
        description: `${type.toLowerCase()} transaction - ${categories[i%categories.length]}`,
        transactionAt: new Date(Date.now() - (i%120)*86400000 - (i%24)*3600000)
      });
    }
    await prisma.bankTransaction.createMany({ data: txs });
  }
  console.log("Seed complete. Demo login: demo@ledgerly.app / Ledgerly@123");
}
main().finally(()=>prisma.$disconnect());
