package com.rasp.app.Decorator;

import com.rasp.app.helper.StudentHelper;
import com.rasp.app.resource.Student;
import platform.db.Expression;
import platform.db.REL_OP;
import platform.decorator.BaseDecorator;
import platform.resource.BaseResource;
import platform.util.ApplicationException;
import platform.util.ExceptionSeverity;
import platform.util.Util;
import platform.webservice.BaseService;
import platform.webservice.ServletContext;

import java.util.Map;

public class StudentDecorator extends BaseDecorator {
    public StudentDecorator() {super(new Student());}

    @Override
    public BaseResource[] getQuery(ServletContext ctx, String queryId, Map<String, Object> map, BaseService service) throws ApplicationException {
        System.out.println("HI");
        if("GET_STUDENT_BY_EMAIL".equalsIgnoreCase(queryId)){
            System.out.println("Checking student by email...");
            System.out.print(map);
            String email = (String) map.get(Student.FIELD_STUDENT_EMAIL);
            if(Util.isEmpty(email)){
                throw new ApplicationException(ExceptionSeverity.ERROR, "Email not provided");
            }
            Expression e = new Expression(Student.FIELD_STUDENT_EMAIL, REL_OP.EQ, email);
            BaseResource[] students = StudentHelper.getInstance().getByExpression(e);
            if (students == null || students.length == 0) {
                throw new ApplicationException(ExceptionSeverity.WARNING, "No student found for email: " + email);
            }
            Student student = (Student) students[0];
            String rollno = student.getRoll_no();
            System.out.println("Student found for email: " + email + ", Roll No: " + rollno);
            return students; // Return that specific student record
        }

        return super.getQuery(ctx, queryId, map, service);


    }
}
