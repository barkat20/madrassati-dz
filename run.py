import os
import uvicorn

if __name__ == "__main__":
    port = int(os.getenv("PORT", "8080"))
    host = "0.0.0.0" if os.getenv("K_SERVICE") else "127.0.0.1"
    uvicorn.run("app.main:app", host=host, port=port, reload=False)
