export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="flex flex-col md:flex-row justify-between items-center p-4 bg-white shadow">
        <a href="#" className="text-blue-600 font-bold">Logo</a>
        <div className="flex flex-col md:flex-row gap-4 mt-2 md:mt-0">
          <a href="#" className="hover:text-blue-600">Home</a>
          <a href="#" className="hover:text-blue-600">Features</a>
          <a href="#" className="hover:text-blue-600">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <header className="text-center p-8">
        <h2 className="font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent text-xl md:text-3xl lg:text-5xl">
          Welcome to Tailwind Basics
        </h2>
        <img
          src="https://picsum.photos/600/300"
          alt="Hero"
          className="rounded-lg shadow-lg mt-6 transition-transform transform hover:scale-105"
        />
        <button className="mt-6 px-4 py-2 rounded bg-gray-200 hover:bg-gray-300 active:bg-gray-400">
          Click Me
        </button>
      </header>

      {/* Features Grid */}
      <section className="p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {["Feature 1", "Feature 2", "Feature 3"].map((title) => (
          <div key={title} className="bg-white shadow rounded-lg p-4">
            <img
              src="https://picsum.photos/200"
              alt={title}
              className="rounded-lg shadow-lg mb-4"
            />
            <h3 className="font-bold mb-2">{title}</h3>
            <p className="text-gray-600 mb-4">This is a description.</p>
            <button className="px-3 py-2 rounded bg-gray-200 hover:bg-gray-300 active:bg-gray-400">
              Learn More
            </button>
          </div>
        ))}
      </section>

      {/* Table */}
      <section className="p-8">
        <table className="w-full border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2">Name</th>
              <th className="border px-4 py-2">Email</th>
              <th className="border px-4 py-2">Role</th>
            </tr>
          </thead>
          <tbody>
            {Array(4).fill(null).map((_, i) => (
              <tr
                key={i}
                className={`hover:bg-gray-100 ${
                  i % 2 === 0 ? "bg-white" : "bg-gray-50"
                }`}
              >
                <td className="border px-4 py-2">User {i + 1}</td>
                <td className="border px-4 py-2">user{i + 1}@mail.com</td>
                <td className="border px-4 py-2">Member</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Contact Form */}
      <section className="p-8">
        <form className="max-w-md mx-auto space-y-4">
          <input
            type="text"
            placeholder="Name"
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
          />
          <button className="w-full py-2 bg-blue-500 text-white rounded hover:bg-blue-600 active:bg-blue-700">
            Submit
          </button>
        </form>
      </section>

      {/* Styled List */}
      <section className="p-8">
        <ul className="list-disc list-inside pl-5">
          {["Item 1", "Item 2", "Item 3"].map((item) => (
            <li key={item} className="hover:text-blue-600">
              {item}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
