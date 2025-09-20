import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  GraduationCap, BookOpen, Users, Star, Clock, CheckCircle,
  PlayCircle, Award, BarChart3, DollarSign, Calendar
} from "lucide-react";

const mockCourses = [
  {
    id: "COURSE-001",
    title: "Digital Marketing Fundamentals",
    instructor: "Sarah Johnson",
    category: "Marketing",
    level: "Beginner",
    duration: "6 weeks",
    price: 299,
    enrolled: 145,
    capacity: 200,
    rating: 4.8,
    status: "active",
    startDate: "2024-02-01",
    description: "Complete guide to digital marketing strategies and tools",
    modules: 12,
    completionRate: 87
  },
  {
    id: "COURSE-002",
    title: "Advanced Web Development",
    instructor: "Alex Rodriguez",
    category: "Technology",
    level: "Advanced",
    duration: "10 weeks",
    price: 599,
    enrolled: 89,
    capacity: 150,
    rating: 4.9,
    status: "active",
    startDate: "2024-01-15",
    description: "Master modern web development with React and Node.js",
    modules: 20,
    completionRate: 92
  },
  {
    id: "COURSE-003",
    title: "Business Strategy Essentials",
    instructor: "Dr. Emily Chen",
    category: "Business",
    level: "Intermediate",
    duration: "8 weeks",
    price: 449,
    enrolled: 67,
    capacity: 100,
    rating: 4.7,
    status: "enrollment",
    startDate: "2024-02-15",
    description: "Strategic thinking and business planning fundamentals",
    modules: 16,
    completionRate: 0
  }
];

const mockStudents = [
  {
    id: "STU-001",
    name: "John Smith",
    email: "john@example.com",
    enrolledCourses: 2,
    completedCourses: 1,
    totalProgress: 75,
    certificates: 1,
    joinDate: "2023-12-01"
  },
  {
    id: "STU-002",
    name: "Maria Garcia",
    email: "maria@example.com",
    enrolledCourses: 3,
    completedCourses: 2,
    totalProgress: 88,
    certificates: 2,
    joinDate: "2023-11-15"
  },
  {
    id: "STU-003",
    name: "David Wilson",
    email: "david@example.com",
    enrolledCourses: 1,
    completedCourses: 0,
    totalProgress: 45,
    certificates: 0,
    joinDate: "2024-01-10"
  }
];

export default function TrainingCourses() {
  const [view, setView] = useState("courses");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");

  const filteredCourses = mockCourses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === "all" || course.category.toLowerCase() === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800";
      case "enrollment": return "bg-blue-100 text-blue-800";
      case "completed": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Beginner": return "bg-green-100 text-green-800";
      case "Intermediate": return "bg-yellow-100 text-yellow-800";
      case "Advanced": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const trainingStats = {
    totalCourses: mockCourses.length,
    activeCourses: mockCourses.filter(c => c.status === "active").length,
    totalStudents: mockStudents.length,
    monthlyRevenue: mockCourses.reduce((sum, c) => sum + (c.price * c.enrolled), 0),
    avgRating: (mockCourses.reduce((sum, c) => sum + c.rating, 0) / mockCourses.length).toFixed(1)
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Training & Courses</h1>
          <p className="text-muted-foreground">Professional training and educational services</p>
        </div>
        <Button>Create New Course</Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Courses</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{trainingStats.totalCourses}</div>
            <p className="text-xs text-muted-foreground">Available courses</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Courses</CardTitle>
            <PlayCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{trainingStats.activeCourses}</div>
            <p className="text-xs text-muted-foreground">Currently running</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{trainingStats.totalStudents}</div>
            <p className="text-xs text-muted-foreground">Enrolled students</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${trainingStats.monthlyRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Course revenue</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Rating</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{trainingStats.avgRating}</div>
            <p className="text-xs text-muted-foreground">Student rating</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <Input
              placeholder="Search courses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1"
            />
            <Button variant="outline" onClick={() => setFilterCategory("marketing")}>Marketing</Button>
            <Button variant="outline" onClick={() => setFilterCategory("technology")}>Technology</Button>
            <Button variant="outline" onClick={() => setFilterCategory("business")}>Business</Button>
            <Button variant="outline" onClick={() => setFilterCategory("all")}>All Categories</Button>
          </div>
        </CardContent>
      </Card>

      {/* Main Content Tabs */}
      <Tabs value={view} onValueChange={setView}>
        <TabsList>
          <TabsTrigger value="courses">Course Catalog</TabsTrigger>
          <TabsTrigger value="students">Student Management</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="certificates">Certificates</TabsTrigger>
        </TabsList>

        <TabsContent value="courses" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            {filteredCourses.map(course => (
              <Card key={course.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <GraduationCap className="w-5 h-5" />
                        {course.title}
                      </CardTitle>
                      <CardDescription>{course.instructor} • {course.duration}</CardDescription>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Badge className={getStatusColor(course.status)}>
                        {course.status}
                      </Badge>
                      <Badge className={getLevelColor(course.level)} variant="outline">
                        {course.level}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">{course.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Price:</span>
                      <p className="font-medium">${course.price}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Rating:</span>
                      <p className="font-medium flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        {course.rating}
                      </p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Enrolled:</span>
                      <p className="font-medium">{course.enrolled}/{course.capacity}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Modules:</span>
                      <p className="font-medium">{course.modules}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Enrollment</span>
                      <span>{Math.round((course.enrolled / course.capacity) * 100)}%</span>
                    </div>
                    <Progress value={(course.enrolled / course.capacity) * 100} className="h-2" />
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">View Details</Button>
                    <Button variant="outline" size="sm">Edit Course</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="students" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Student Directory</CardTitle>
              <CardDescription>Enrolled students and their progress</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockStudents.map(student => (
                  <div key={student.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <Avatar>
                        <AvatarFallback>{getInitials(student.name)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-medium">{student.name}</h4>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>{student.email}</span>
                          <span>•</span>
                          <span>Joined: {student.joinDate}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right text-sm">
                        <p className="font-medium">{student.enrolledCourses} Enrolled</p>
                        <p className="text-muted-foreground">{student.completedCourses} Completed</p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 mb-1">
                          <Award className="w-4 h-4 text-yellow-500" />
                          <span className="text-sm font-medium">{student.certificates}</span>
                        </div>
                        <Progress value={student.totalProgress} className="h-2 w-20" />
                      </div>
                      <Button variant="outline" size="sm">View Profile</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Course Performance Analytics</CardTitle>
              <CardDescription>Enrollment trends and completion rates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {mockCourses.map(course => (
                  <div key={course.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-medium">{course.title}</h4>
                      <div className="flex items-center gap-2">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{course.rating}</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Enrollment Rate:</span>
                        <p className="font-medium">{Math.round((course.enrolled / course.capacity) * 100)}%</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Completion Rate:</span>
                        <p className="font-medium">{course.completionRate}%</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Revenue:</span>
                        <p className="font-medium">${(course.price * course.enrolled).toLocaleString()}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Category:</span>
                        <p className="font-medium">{course.category}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="certificates" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Certificate Management</CardTitle>
              <CardDescription>Student achievements and certifications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockStudents.filter(s => s.certificates > 0).map(student => (
                  <div key={student.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <Award className="w-8 h-8 text-yellow-500" />
                      <div>
                        <h4 className="font-medium">{student.name}</h4>
                        <p className="text-sm text-muted-foreground">{student.certificates} certificate(s) earned</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">View Certificates</Button>
                      <Button variant="outline" size="sm">Download PDF</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
