import express from "express";
import client from "@repo/db";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(cors());

app.get("/users", async (req, res) => {
  try {
    const users = await client.user.findMany({});

    return res.status(200).json({
      users,
    });
  } catch (err) {
    return res.status(500).json({
      error: err,
    });
  }
});

app.post("/user", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(411).json({
        error: "InputValidatipon error",
      });
    }

    const user = await client.user.create({
      data: {
        name: username,
        password,
      },
    });

    return res.status(200).json({
      user,
    });
  } catch (err) {
    return res.status(500).json({
      error: err,
    });
  }
});

app.listen(8080);
