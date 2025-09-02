import { z } from "zod";
export default function App() {
  /*
  const schema = z.string();
  console.log(schema.parse("hello"));
  console.log(schema.safeParse(123));
  const result = schema.safeParse(123);
  if(result.success == false) {
    console.log(result.error)
  }

  //strings, numbers and boolens
  //string
  const username= z.string().min(3).max(15);
  username.parse("sonam");
  username.parse("ggg")

  //numbers
  const age = z.number().int().positive();
  age.parse(5);
  // age.parse(-2);
  age.parse(2);

  //Boolean
  const isActive = z.boolean();
  // isActive.parse('true');
  isActive.parse(true);
  

  //objects
  const userSchema = z.object({
    name: z.string(),
    age: z.number().int().positive(),
    email: z.string().email(),
  });

  const data = {
    name: "Sonam",
    age: 20,
    email: "test@example.com"
  }

  console.log(userSchema.parse(data));
  

  //Arrays
  const numbers = z.array(z.number().int());
  numbers.parse([1,11,1])
  // numbers.parse([1,11,'1'])
  

  //nested objects and array
  const postSchema = z.object({
    title: z.string(),
    tags: z.array(z.string()),
    author: z.object({
      name: z.string(),
      email: z.string().email(),
    }),
  });

  const data = {
    title: "Atomic Habits",
    tags: ["Motivational", "habit", "Psychology"],
    author: {
      name: "Sonam Sherpa",
      email: "sonammzyou@gmail.com",
    },
  };

  console.log(postSchema.parse(data))

  //optional and default values
  const schema = z.object({
    username: z.string(),
    age: z.number().optional(),
    role: z.string().default("user"),
  });

  console.log(schema.parse({username: "Sonam"}));

  //union types (or condition)
  const schema = z.union([z.string(), z.number()])
  schema.parse("hello")
  schema.parse(123)
  schema.parse(true) //error

  //enum and literals
  const role = z.enum(["admin", "user", "guest"]);
  role.parse("admin");
  // role.parse("other");

  const direction = z.literal("north");
  direction.parse("north");
  direction.parse("south");

  //refinements
  const password = z
    .string()
    .min(6)
    .refine((val) => /[0-9]/.test(val), {
      message: "Password must contain a number",
    })
    .refine((val) => /[A-Z]/.test(val), {
      message: "Passwor dmust contain a uppercase",
    });

  password.parse("Abc123");
  // password.parse("abcdef")


  //Error message
  const schema = z.object({
    email: z.string().email("Invalid email format"),
    password: z.string().min(6, "Password too short"),
  });
  const result = schema.safeParse({ email: "bad", password: "123" });

  if (!result.success) {
    console.log(result.error.format().email._errors[0]);
  }
  
  //Ts integeration -> with zod, your schema also defines your ts types automatically
  const userSchema = z.object({
    id: z.number(),
    name: z.string(),
  });

  type User = z.infer<typeof userSchema>;

  const user: User = { id: 1, name: "Sonam" };
  */
  return "hello world";
}
