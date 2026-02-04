import Fastify from "fastify";
import {registerTaskRoutes} from "./routes/tasks";

const app = Fastify({
    logger:true
})

app.register(registerTaskRoutes);

app.listen({port:3000},(err)=>{
    if(err){
        app.log.error(err);
        process.exit(1);
    }
})
