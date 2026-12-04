// import mongoose from 'mongoose';
// import ApiError from '../utils/api-error.js';

// const  connectDB=async()=>{
//     try{
//         const conn=await mongoose.connect(process.env.MONGODB_URI)
//     }
//     catch(error){
//           console.log("MongoDB connection error:", error);
//         throw error;
//     }

// }
// export {connectDB}


import mongoose from 'mongoose';
import dns from 'node:dns';
import ApiError from '../utils/api-error.js';

// Use Google DNS to resolve MongoDB Atlas SRV records
dns.setServers(['8.8.8.8', '8.8.4.4']);

// const connectDB = async () => {
//     try {
//         const conn = await mongoose.connect(process.env.MONGODB_URI);
//         console.log(`MongoDB Connected: ${conn.connection.host}`);
//     } catch (error) {
//         console.log("MongoDB connection error:", error);
//         throw error;
//     }
// };


const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI, {
            dbName: "ipl_management_system"
        });

        console.log(
            `MongoDB Connected: ${conn.connection.host}/${conn.connection.name}`
        );
    } catch (error) {
        console.log("MongoDB connection error:", error);
        throw error;
    }
};

export { connectDB };
