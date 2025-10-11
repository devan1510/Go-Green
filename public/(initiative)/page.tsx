"use client";
import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { MapPin } from "lucide-react";
import { createEvent } from "@/utils/db/actions";
import { Toast } from "react-hot-toast";

const Initiative = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [open, setOpen] = useState(false);
  const [newevent, setNewEvent] = useState({
    title: "",
    date: "",
    startTime: "",
    location: "",
    description: "",
  });

  const [events, setEvents] = useState<
    Array<{
      id: number;
      location: string;
      event_date: Date;
      // start_title: ;
      description: string;
    }>
  >([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewEvent((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      const initiative = (await createEvent(
        user.id,
        newevent.location,
        newevent.title,
        newevent.date,
        newevent.start_time
      )) as any;

      toast.success(
        `Report submitted successfully! You've earned 10 points for reporting waste.`
      );
    } catch (error) {
      console.error("Error creating this initiative:", error);
      toast.error("Failed to create report. Please try again.");
    } finally {
      setOpen(false);
    }
  };
  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto">
      <h2 className="text-3xl font-semibold mb-6 text-gray-800">
        Upcoming Initiatives
      </h2>

      <div className="mb-4 flex items-center">
        <Input
          type="text"
          placeholder="Search by Location..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="mr-2"
        />
        <Button variant="outline" size="icon">
          <Search className="h-4 w-4" />
        </Button>
      </div>
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="max-h-96 overflow-y-auto">
          <table className="w-full">
            <thead className="bg-gray-50 sticky top-0">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Title
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Start Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Event Date
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {events.map((event) => (
                <tr
                  key={event.id}
                  className="hover:bg-gray-50 transition-colors duration-200"
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <MapPin className="inline-block w-4 h-4 mr-2 text-green-500" />
                    {event.location}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {event.eventDate}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {event.starTime}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {event.description}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <Button
          className="bg-green-600 hover:bg-green-700 text-white text-lg py-6 px-10 rounded-full font-medium transition-all duration-300 ease-in-out transform hover:scale-105"
          onClick={() => setOpen(true)}
        >
          start your initiative
        </Button>

        {open && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-md">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">Create an Event</h2>
                <button
                  onClick={() => setOpen(false)}
                  className="text-gray-500 hover:text-gray-800"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Event Title */}
                <div>
                  <label className="block font-medium">Event Title</label>
                  <input
                    type="text"
                    name="title"
                    value={newevent.title}
                    onChange={handleChange}
                    className="w-full p-2 border rounded-lg"
                    placeholder="Enter event title"
                    required
                  />
                </div>

                {/* Date & Start Time */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-medium">Date</label>
                    <input
                      type="date"
                      name="date"
                      value={newevent.date}
                      onChange={handleChange}
                      className="w-full p-2 border rounded-lg"
                      required
                    />
                  </div>
                  <div>
                    <label className="block font-medium">Start Time</label>
                    <input
                      type="time"
                      name="startTime"
                      value={newevent.startTime}
                      onChange={handleChange}
                      className="w-full p-2 border rounded-lg"
                      required
                    />
                  </div>
                </div>

                {/* Location */}
                <div>
                  <label className="block font-medium">Location</label>
                  <input
                    type="text"
                    name="location"
                    value={newevent.location}
                    onChange={handleChange}
                    className="w-full p-2 border rounded-lg"
                    placeholder="Enter location"
                    required
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block font-medium">Description</label>
                  <textarea
                    name="description"
                    value={newevent.description}
                    onChange={handleChange}
                    className="w-full p-2 border rounded-lg"
                    placeholder="Enter event description"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full bg-green-400 text-white p-2 rounded-lg hover:bg-green-700"
                >
                  Book Event
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Initiative;
