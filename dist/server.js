import http from 'node:http';
import app from "./index.js";
import "dotenv/config";
const server = http.createServer(app);
server.listen(process.env.PORT || 5000, () => {
    console.log(`server is listening on port ${process.env.PORT}`);
});
//# sourceMappingURL=server.js.map