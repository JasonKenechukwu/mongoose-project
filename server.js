require("dotenv").config();
const mongoose = require("mongoose");

// Connect only when a real Atlas URI has been supplied in the private .env file.
if (process.env.MONGO_URI) {
  mongoose
    .connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    .catch((error) => {
      console.error("MongoDB connection failed:", error.message);
    });
}

const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: [String],
});

const Person = mongoose.model("Person", personSchema);

// Mongoose 9 removed document callbacks, so keep the exercise's callback API here.
function finish(promise, done) {
  promise.then((data) => done(null, data)).catch((error) => done(error));
}

function createAndSavePerson(done) {
  const person = new Person({
    name: "Ada Lovelace",
    age: 36,
    favoriteFoods: ["pasta", "tea"],
  });
  finish(person.save(), done);
}

function createManyPeople(arrayOfPeople, done) {
  finish(Person.create(arrayOfPeople), done);
}

function findPeopleByName(personName, done) {
  finish(Person.find({ name: personName }).exec(), done);
}

function findOneByFood(food, done) {
  finish(Person.findOne({ favoriteFoods: food }).exec(), done);
}

function findPersonById(personId, done) {
  finish(Person.findById(personId).exec(), done);
}

function findEditThenSave(personId, done) {
  finish(
    Person.findById(personId)
      .exec()
      .then((person) => {
        if (!person) {
          throw new Error("Person not found");
        }
        person.favoriteFoods.push("hamburger");
        return person.save();
      }),
    done,
  );
}

function findAndUpdate(personName, done) {
  finish(
    Person.findOneAndUpdate(
      { name: personName },
      { age: 20 },
      { new: true },
    ).exec(),
    done,
  );
}

function removeById(personId, done) {
  finish(Person.findByIdAndDelete(personId).exec(), done);
}

function removeManyPeople(done) {
  finish(Person.deleteMany({ name: "Mary" }).exec(), done);
}

function queryChain(done) {
  finish(
    Person.find({ favoriteFoods: "burritos" })
      .sort({ name: 1 })
      .limit(2)
      .select("-age")
      .exec(),
    done,
  );
}

module.exports = {
  Person,
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain,
};
